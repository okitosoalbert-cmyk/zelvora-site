#!/usr/bin/env bash
# analyse-video.sh : décortique une vidéo de référence avant de la refaire.
# Usage : bash analyse-video.sh <video> <dossier_de_sortie>
# Produit : infos techniques, planche à 2 i/s (planche.png), coupes détectées,
#           silences, tempo estimé et temps forts de la musique.
set -euo pipefail
V="$1"; OUT="$2"; mkdir -p "$OUT"

echo "== Format"
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of compact "$V"

echo "== Planche (2 images/s) -> $OUT/planche.png"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
N=$(python3 -c "import math;print(math.ceil(float('$DUR')*2))"); COLS=6; ROWS=$(( (N + COLS - 1) / COLS ))
ffmpeg -v error -y -i "$V" -vf "fps=2,scale=240:-1,tile=${COLS}x${ROWS}" -frames:v 1 "$OUT/planche.png"
echo "   case n = seconde n/2 (lecture ligne par ligne)"

echo "== Coupes (changement de plan de la caméra ; le contenu d'un écran filmé se lit sur la planche)"
ffmpeg -hide_banner -i "$V" -vf "scale=180:-1,select='gt(scene,0.12)',showinfo" -f null - 2>&1 \
  | grep -o "pts_time:[0-9.]*" | sed 's/pts_time://' | awk '{printf "%.2f s  ", $1} END {print ""}'

echo "== Son"
ffmpeg -v error -y -i "$V" -vn -ac 1 -ar 16000 "$OUT/audio.wav"
ffmpeg -hide_banner -i "$OUT/audio.wav" -af "silencedetect=n=-40dB:d=0.3" -f null - 2>&1 | grep -o "silence_\(start\|end\): [0-9.]*" | tr '\n' ' '; echo
python3 -I - "$OUT/audio.wav" <<'EOF'
import sys, wave, numpy as np
w = wave.open(sys.argv[1]); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float)
hop = 160; e = np.array([np.sqrt(np.mean(a[i:i + hop * 4] ** 2)) for i in range(0, len(a) - hop * 4, hop)])
d = np.maximum(0, np.diff(e)); d = d / (d.max() or 1)
on = []
for i in range(1, len(d) - 1):
    if d[i] > .35 and d[i] >= d[i - 1] and d[i] >= d[i + 1]:
        t = i * hop / 16000
        if not on or t - on[-1] > .12: on.append(t)
print('temps forts :', ' '.join(f'{t:.2f}' for t in on))
ac = np.correlate(d - d.mean(), d - d.mean(), 'full')[len(d) - 1:]; lags = np.arange(len(ac)) * hop / 16000
m = (lags > .3) & (lags < 1.0); L = lags[m][np.argmax(ac[m])]
print(f'tempo estimé : {60 / L:.0f} BPM (un temps = {L:.3f} s)')
EOF
echo "== Ensuite : regarder planche.png, puis extraire des images nettes aux moments clés :"
echo "   ffmpeg -ss <s> -i video -frames:v 1 image.png"
