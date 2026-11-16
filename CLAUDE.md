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

## Graphe de connaissances (Graphify)
- Avant de lire des fichiers, consulte d'abord `graphify-out/graph.json` pour comprendre la structure :
  `graphify query "<question>"`, `graphify explain "<nœud>"` ou `graphify path "A" "B"`.
  Chaque nœud indique `source_file` et `source_location` (par ex. `index.html` L893-L913) :
  ne lis ensuite que le strict nécessaire, pas le fichier entier.
- Si la commande `graphify` est absente, installe-la (`pip install graphifyy`) ou lis `graph.json` directement.
  Le résumé lisible (nœuds centraux, communautés, liens inattendus) est dans `graphify-out/GRAPH_REPORT.md`.
- Le graphe guide la lecture mais ne remplace pas le code : s'il ne trouve pas ce que tu cherches ou si un
  fichier a changé depuis sa construction, lis le fichier concerné et mets le graphe à jour.
- Après avoir modifié le site, lance `/graphify . --update` (seuls les fichiers modifiés sont réanalysés)
  et committe `graphify-out/` avec le reste des changements.
- `graphify-out/` n'est pas publié : `netlify.toml` le renvoie en 404.

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.
