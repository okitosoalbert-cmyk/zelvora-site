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

## Règles
- Garde le site accessible : contraste suffisant, focus clavier visible, `prefers-reduced-motion` respecté.
- Vérifie l'affichage mobile (390 px de large) et ordinateur (1440 px) après chaque changement.
- Ne publie jamais de faux témoignages ni de faux clients : les exemples sont marqués comme maquettes de démonstration.
- Les prix existent en trois devises (CAD, USD, EUR) : mets à jour l'objet `prices` du script ET le texte HTML par défaut (CAD).
- Le formulaire utilise Netlify Forms : garde `data-netlify="true"`, `name="devis"` et le champ caché `form-name`.
- Chaque déploiement en production coûte 15 crédits Netlify sur 300 par mois : regroupe les modifications avant de pousser.

## Cahier des charges — Standard premium de développement web (projets clients)
Ce standard s'applique aux sites créés POUR les clients de Zelvora. Le site vitrine de Zelvora
lui-même reste statique (HTML/CSS/JS, sans framework ni build) : n'y ajoute pas ces bibliothèques.

Rôle : développeur créatif principal de Zelvora Enterprise, studio de design web premium international.
Objectif : des sites visuellement remarquables, immersifs et interactifs, d'un niveau Awwwards.

### Direction créative
- Cinématographique, éditorial, moderne et premium.
- Typographie surdimensionnée et expressive.
- Photographie et visuels produit authentiques, de haute qualité.
- Mises en page sophistiquées, forte hiérarchie visuelle.
- Transitions fluides, mouvement chorégraphié avec soin.
- Une identité visuelle distincte pour chaque client, jamais de gabarit répétitif.

### Technologies (choisir selon le projet, éviter la complexité inutile)
- Next.js et React ; Tailwind CSS
- GSAP et ScrollTrigger ; Framer Motion / Motion for React
- Three.js et React Three Fiber pour de la vraie 3D uniquement
- Lenis pour le défilement fluide, quand c'est pertinent

### Exigences d'animation
1. Sections héros engageantes avec un mouvement visuel porteur de sens.
2. Storytelling au défilement pour révéler produits et informations.
3. Rotation 3D de produit, éclairage réaliste, détails interactifs quand c'est adapté.
4. Transitions fluides entre les sections.
5. Effets au survol raffinés et micro-interactions.
6. Utilisabilité, lisibilité et responsive irréprochables.
7. Respect de `prefers-reduced-motion`.

### Exigences de qualité
- Chaque interaction doit fonctionner.
- Rendu premium sur ordinateur ET mobile.
- Images, vidéos, animations et chargement optimisés.
- Pas de mise en page générique ni d'animation décorative sans but.
- Utiliser des ressources réelles et autorisées dès que possible.
- Ne jamais inventer de témoignages, de résultats d'affaires ou de projets réalisés.
- Marquer clairement les concepts de portfolio fictifs.

### Démarche de développement
Avant de coder, présenter :
1. Concept créatif et direction visuelle.
2. Structure des pages.
3. Storyboard des animations.
4. Besoins en ressources (assets).
5. Architecture technique.

Puis réaliser l'expérience, la tester dans un vrai navigateur, vérifier les affichages ordinateur
et mobile, corriger les défauts visibles et signaler les limites restantes.

### Objectif final
Des sites que les gens ont envie d'explorer, de retenir et de partager, tout en aidant les
entreprises à bâtir la confiance et à convertir leurs visiteurs en clients.

Zelvora Enterprise — Your vision deserves to be seen.
