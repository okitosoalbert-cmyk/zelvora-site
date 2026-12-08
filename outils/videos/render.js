#!/usr/bin/env node
// Génère les vidéos verticales Zelvora (1080 x 1920, 30 images/s, MP4 H.264) à partir de scripts.json.
// Usage : node outils/videos/render.js            -> rend toutes les vidéos dont le fichier n'existe pas encore
//         node outils/videos/render.js v01 v02    -> rend (ou refait) seulement ces vidéos
// Sortie : reseaux/videos/<id>.mp4 et reseaux/videos/<id>.jpg (couverture)
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "reseaux/videos");
const FPS = 30;
const scripts = JSON.parse(fs.readFileSync(path.join(__dirname, "scripts.json"), "utf8")).videos;

async function render(browser, s) {
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
  await page.addInitScript((data) => { window.SCRIPT = data; }, s);
  await page.goto("file://" + path.join(__dirname, "template.html"));
  await page.evaluate(() => document.fonts.ready);
  const duration = await page.evaluate(() => window.DURATION);
  const frames = Math.round(duration * FPS);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "zelvora-" + s.id + "-"));
  for (let f = 0; f < frames; f++) {
    await page.evaluate((t) => window.renderAt(t), f / FPS);
    await page.screenshot({ path: path.join(tmp, String(f).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 92 });
  }
  // Couverture : l'image d'accroche, 1,5 s après le début.
  await page.evaluate(() => window.renderAt(1.5));
  await page.screenshot({ path: path.join(OUT, s.id + ".jpg"), type: "jpeg", quality: 90 });
  await page.close();

  const mp4 = path.join(OUT, s.id + ".mp4");
  // Piste audio silencieuse : certains réseaux refusent les vidéos sans piste son.
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(tmp, "%05d.jpg"),
    "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
    "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-profile:v", "high", "-crf", "20",
    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", mp4]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`${s.id} : ${duration.toFixed(1)} s, ${(fs.statSync(mp4).size / 1e6).toFixed(1)} Mo -> ${path.relative(ROOT, mp4)}`);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const wanted = process.argv.slice(2);
  const todo = scripts.filter((s) => wanted.length ? wanted.includes(s.id) : !fs.existsSync(path.join(OUT, s.id + ".mp4")));
  if (!todo.length) { console.log("Rien à rendre : toutes les vidéos existent déjà."); return; }
  const browser = await chromium.launch();
  try { for (const s of todo) await render(browser, s); } finally { await browser.close(); }
})();
