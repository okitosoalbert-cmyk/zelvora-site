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

## Hallmark : toujours actif
- Pour TOUT travail d'interface sur ce site (création, modification, restylage, refonte, revue
  de HTML ou CSS, y compris `index.html` et `merci.html`), utilise toujours le skill `hallmark`,
  même si on ne le nomme pas. Applique au minimum son « Floor » et lance
  `node ~/.claude/skills/hallmark/scripts/sloplint.mjs <fichier> --render` avant de livrer.
- Ne laisse pas Hallmark tirer un thème au hasard : l'identité Zelvora ci-dessus (couleurs,
  polices) reste la référence ; elle sert de thème Hallmark.
- Si le skill est absent, installe-le : `npx skills add nutlope/hallmark -g`.

## Impeccable : toujours actif
- Pour TOUT travail d'interface, utilise aussi le skill `impeccable` (critique, audit, polissage,
  animation), même si on ne le nomme pas. Il s'agit d'un raffinement : garde l'identité Zelvora,
  le contenu et les fonctions ; aucune refonte sans demande explicite.
- En cas de conflit : identité Zelvora (ci-dessus), puis Floor de Hallmark, puis Impeccable.
- Si le skill est absent : `npx impeccable install` (portée globale).

## Sécurité : toujours active
- Après CHAQUE création ou modification du site (pages, formulaire Netlify, scripts, `netlify.toml`),
  utilise le skill `security-audit` (Cloudflare) en mode « diff review » sur les changements,
  avant de livrer et avant chaque push. Corrige les failles trouvées et résume-les.
- Audit complet (unit review, 1 à 2,5 h, plusieurs dizaines de dollars) seulement sur demande explicite.
- Si le skill est absent : cloner `https://github.com/cloudflare/security-audit-skill` et copier
  `skills/security-audit` dans `~/.claude/skills/`.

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
