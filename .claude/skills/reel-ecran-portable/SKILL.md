---
name: reel-ecran-portable
description: Analyser une vidéo de motion design de référence (un reel Instagram/TikTok, souvent un portable posé sur une table qui affiche une suite de scènes animées) puis refaire le même type de vidéo, entièrement en code, aux couleurs d'une marque. À utiliser quand on fournit un reel ou une vidéo en disant « fais la même chose », « rétro-ingénierie », « reproduis ce style », « reel de motion design », « vidéo d'un écran de portable animé », ou pour une vidéo promo verticale de Zelvora ou d'un client.
---

# Reel « écran de portable » en code

Méthode éprouvée sur un reel de @MOTIONLOVED (décembre 2026). Elle produit un MP4 vertical
1080x1920 avec musique, entièrement calculé en code (aucune image ni vidéo), en environ 2 minutes de rendu.

## 1. Décortiquer la référence
```bash
bash .claude/skills/reel-ecran-portable/scripts/analyse-video.sh <video> <scratchpad>/analyse
```
Le script donne le format, une planche à 2 images/s, les coupes de caméra, les silences, le tempo
et les temps forts. Ensuite :
- Lire `planche.png` (case n = seconde n/2) et noter **les deux couches** :
  1. le film affiché à l'écran : liste des scènes, durée, couleurs, type d'animation ;
  2. la mise en scène : appareil, angle, reflet, lumière, titre en surimpression, fin.
- Extraire des images nettes aux moments clés (`ffmpeg -ss <s> -i video -frames:v 1 x.png`) pour
  lire les détails : habillage (libellés dans les coins, code temporel), typographie, transitions.
- Les coupes de la détection ne voient que les changements de plan de la caméra : les changements
  de scène dans un écran filmé se lisent sur la planche.
- Whisper n'est utile que si la vidéo parle (son modèle se télécharge depuis un hôte souvent bloqué).
- Un lien Instagram ne se télécharge pas ici (hôte bloqué) : demander le fichier MP4.

## 2. Règles
- **Refaire la technique, jamais le contenu** : scènes, textes, logo et musique sont à nous.
  La skill `reverse-any-video` (clone image par image) demande HeyGen Pro et ne convient
  qu'à une vidéo dont l'utilisateur détient les droits.
- Couleurs, polices et ton de la marque (voir `CLAUDE.md` pour Zelvora).
- Chiffres inventés (tableau de bord, etc.) marqués « maquette fictive » à l'écran.
- Les fichiers produits restent hors du site : le scratchpad, ou `demos/<nom>/` seulement si l'utilisateur veut publier.

## 3. Construire à partir du gabarit
Copier `templates/reel.html` et `scripts/render.mjs` dans un dossier de travail situé à deux
niveaux sous la racine du dépôt (par exemple `<racine>/demos/<nom>/`), sinon corriger le chemin
`../../fonts/` des `@font-face`. Points à modifier :

| Quoi | Où |
|---|---|
| Couleurs, polices | `C`, `HEAD`, `BODY` |
| Scènes et durées | tableau `SCENES` (une mesure = 2 s à 120 BPM ; chaque coupe sur un temps) |
| Contenu d'une scène | fonction `scene…` (reçoit le temps local `lt` et le temps global `t`) |
| Habillage de l'écran | `hud()` |
| Logo | `logoMark()` |
| Cadrage, angle | `frameCamera()` : `yaw` rotation du portable, `dist` recul, `target` point visé |
| Titre en surimpression | `overlayTitle()` |
| Fin | bloc `outro` dans `draw()` |
| Musique et bruitages | `window.SCORE` (accords, batterie, coupure avant la fin, bruitages calés) |

Le gabarit contient 11 scènes types à recycler : grille et ligne de balayage, titre lettre par lettre,
vague 3D isométrique avec globe, mot géant qui frappe, mot lumineux sur motif défilant,
tableau de bord (compteur, anneau, barres, courbe), flux de particules, anneau qui explose,
carte d'interface avec curseur et bouton, formes qui se transforment, logo de fin.

Comment la mise en scène fonctionne (à garder) :
- le film (1440x900) est dessiné sur un canevas hors écran, puis plaqué en perspective exacte
  sur l'écran par WebGL ; le clavier et le châssis sont projetés avec la même matrice ;
- le reflet est le même portable symétrique par rapport à la table (y → −y), flouté et fondu ;
- la couleur moyenne de l'écran éclaire le mur et la table à chaque image ;
- `draw(frame)` est une fonction pure du numéro d'image : pas de `Math.random`, pas d'état accumulé.

## 4. Rendre et vérifier
Depuis le dossier de travail :
```bash
node render.mjs reel.html planche.jpg --sheet 1        # planche, une image par seconde
node render.mjs reel.html still --stills 2.6s,9.6s     # images précises (rapide)
node render.mjs reel.html reel.mp4                     # vidéo complète + musique (~2 min)
node <racine>/.claude/skills/soundtrack/scripts/sync-check.mjs reel.mp4 --cues-file reel.cues.json
```
Regarder la planche, corriger par images fixes, ne refaire le rendu complet qu'à la fin.
`sync-check` doit valider toutes les coupes (±100 ms, sans saut de plus de 6 dB).
Puis supprimer `reel.wav` et `reel.cues.json`, et envoyer le MP4 à l'utilisateur.

## Pièges déjà rencontrés
- **Polices** : `render.mjs` attend `window.READY` (chargement des polices), sinon le premier rendu sort en police de secours.
- **Cadrage** : un portable trop grand sort du cadre en 9:16. Reculer (`dist` ≈ 95) et décaler `target.x` (≈ +5).
- **Particules en flux** : intégrer depuis le début de la scène les fait converger en un seul trait.
  Faire partir chaque brin d'un point qui glisse lentement et l'intégrer sur 12 pas seulement.
- **Texte de fin** : il ne doit pas recouvrir le logo affiché à l'écran ; le placer sous le portable, sur le reflet.
- **Musique** : vérifier que la coupure avant la fin commence au bon moment (`sec >= 14.5`), sinon
  la musique s'arrête une mesure trop tôt. Faire entrer les instruments par étapes pour éviter les sursauts.
- **Taille du canevas** : largeur et hauteur paires (H.264).
