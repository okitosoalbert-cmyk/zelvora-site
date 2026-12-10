# Consignes pour Claude Code

Site statique (HTML, CSS et JavaScript sans framework ni étape de build) de Zelvora Enterprise,
une agence de création de sites web pour petites entreprises, au Canada et à l'international.
Le propriétaire est francophone : réponds en français.

## Structure
- Tout le site est dans `index.html` : styles dans `<style>`, scripts en bas de page dans `<script>`.
- `merci.html` est la page de confirmation du formulaire Netlify `devis`.
- Pas de dépendance externe : les polices sont dans `fonts/`, ne réintroduis pas Google Fonts.

## Identité visuelle (variables CSS dans `:root`)
- Sarcelle `--teal` #0E5E5A (couleur principale), `--teal-deep` #0A4542
- Soleil `--sun` #FFC83D (boutons principaux)
- Encre `--ink` #16233B (texte), `--ink-soft` #4A5770
- Menthe `--mint` #DDF1EC, brume `--mist` #F2F6F8
- Titres : Bricolage Grotesque (500, 700, 800). Texte : Figtree (400, 500, 600).

## Skills à utiliser pour améliorer le site
Quand on te demande d'améliorer, de modifier ou de compléter le site, commence par regarder
TOUTES les skills, plugins et agents disponibles dans ton environnement, et utilise les meilleurs
pour chaque aspect : design, interface et expérience utilisateur, accessibilité, identité de marque,
images et bannières, rédaction et marketing, référencement Google, performance, tests.
Ne te limite à aucune liste : si tu connais une skill plus adaptée ou plus puissante, utilise-la.

Pour une amélioration complète, une démarche efficace : audit de l'existant → propositions →
modifications → vérification (référencement, accessibilité, performance) → test mobile et
ordinateur → push.

## Agents du projet
- **Althy 1** (`.claude/agents/althy-1.md`) : landing pages cinématiques avec héros vidéo
  (mot géant derrière le sujet en `mix-blend-mode: darken`, révélation à `REVEAL_AT`).
  Contient le brief de référence KINGFISHER. Les démos vont dans `demos/<nom>/`, jamais dans `index.html`.

## Skills vidéo et animation (`.claude/skills/`)
81 skills tierces (licences MIT/Apache conservées dans chaque dossier) :
- **HyperFrames** (heygen-com/hyperframes) : `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`,
  `reverse-any-video`, `remotion-to-hyperframes`, `slideshow`, `style-sampling`, `figma`. Le CLI se lance avec `npx hyperframes`.
- **ffmpeg-skill** (kajisho5) : 42 outils FFmpeg locaux (couper, sous-titrer, exporter).
- **shorts** (AgriciDaniel/claude-shorts) : vidéo longue → Shorts/Reels sous-titrés (`bash .claude/skills/shorts/setup.sh` pour Remotion).
- **ghost-editor** (kurbaitaev) : reel vertical à partir d'une prise face caméra. Lancer `scripts/doctor.sh` ;
  les sons et musiques se téléchargent avec `scripts/library_restore.py` (non versionnés).
- **Three.js** (CloudAI-X) : 13 skills `threejs-*`.
- **Motion Skills** (iart-ai, 19 packs, 56 skills) : animation web, typographie cinétique, pubs, explainers, etc.
  Renommées pour éviter les doublons : `tiktok-lower-thirds`, `webgl-threejs-animation`.
Outils Python utilisés par ces skills (à réinstaller dans une nouvelle session cloud) :
`pip install yt-dlp openai-whisper faster-whisper mediapipe opencv-python-headless pillow google-genai`.
Les vidéos produites pour le site restent dans `demos/<nom>/` et doivent respecter `prefers-reduced-motion`.
- **reel-ecran-portable** (skill du projet) : analyser un reel de motion design et refaire le même type de vidéo
  en code (portable 3D sur table réfléchissante, film de scènes animées, musique synthétisée). Gabarit et méthode dans la skill.

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.
