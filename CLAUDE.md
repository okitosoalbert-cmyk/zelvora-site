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

## Cahier des charges (priorité absolue)
- Chaque fois que tu crées ou modifies un site, tu dois respecter la vision, les objectifs, le ton, le public cible
  et les contraintes décrits dans le cahier des charges de Zelvora Enterprise.
- Avant de commencer : lis le cahier des charges (fichier `CAHIER_DES_CHARGES.md` à la racine). S'il est absent,
  demande-le au propriétaire au lieu de l'inventer.
- En cas de conflit entre une idée d'amélioration et le cahier des charges, le cahier des charges l'emporte.
- À la fin de chaque travail, indique brièvement comment le résultat respecte le cahier des charges.

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.
