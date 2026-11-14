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
Quand on te demande d'améliorer, de modifier ou de compléter le site, charge d'abord les skills
pertinentes parmi celles disponibles (si une skill n'est pas installée, dis-le et continue sans elle) :

1. **frontend-design** : avant tout changement visuel, pour garder un design distinctif et éviter
   l'apparence « modèle générique ».
2. **ui-ux-pro-max** : pour toute revue ou amélioration de l'interface (accessibilité, mobile,
   lisibilité, formulaire, conversion). Termine par sa liste de vérification avant livraison.
3. **brand** et **design** : pour le logo, les couleurs, le ton des textes et toute nouvelle image
   (bannières, image de partage `og.png`, icônes).
4. **banner-design** : pour les bannières des réseaux sociaux et les visuels d'en-tête.
5. **searchfit-seo** (seo-check, on-page-seo, schema-markup, technical-seo) : après chaque changement
   de contenu, pour le référencement Google (titres, descriptions, données structurées, vitesse).
6. **marketing** (content-creation, draft-content) : pour réécrire les textes de vente de façon claire et convaincante.

Ordre conseillé pour une amélioration complète : ui-ux-pro-max (audit) → frontend-design et brand
(propositions) → modifications → searchfit-seo (vérification) → test mobile et ordinateur → push.

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.
