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

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.
