# Consignes pour Claude Code

Site statique (HTML, CSS et JavaScript sans framework ni étape de build) de Theivira Enterprise (anciennement Zelvora),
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

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.

## Direction visuelle des nouveaux sites clients (pas `index.html` de Theivira)
Niveau Awwwards, centré sur le produit, sans « look IA ».
- Héros plein écran centré sur le produit (vraie photo ou 3D), typographie énorme, 1 phrase, 1 bouton.
- Défilement narratif en étapes numérotées ; le produit se décompose, se transforme ou immerge (plat qui flotte, avant/après, plongée).
- Palette propre à la marque ; restauration : sombre et chaude.
- 1 ou 2 effets nommés max : vue éclatée, héros avant/après, distorsion liquide, bouton Venom, galerie en spirale, portrait en particules, accordéon d'images, animation ASCII, parallaxe 3D, explosion en trame.
- UX : une seule mise en avant par écran, lois de Fitts et de Hick, réponse < 400 ms, mobile soigné, `prefers-reduced-motion`.
- Interdit (look IA) : violet+noir, dégradés criards, liquid glass, 3 cartes en ligne, bento, Inter/Space Grotesk, émojis, icônes Lucide, coins très arrondis, néon, faux témoignages, 3 niveaux de prix, puces à coches, « ce n'est pas X, c'est Y ».
- Références : Awwwards, Godly, SiteInspire, Codrops (effets), GSAP ScrollTrigger, Three.js, Lenis, bibliothèque MotionSites.
