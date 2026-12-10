# Reel motion Zelvora : rétro-ingénierie et méthode

## Ce que fait le reel de référence (@MOTIONLOVED, 18,4 s)
Vidéo verticale 720x1280, musique électro (environ 150 BPM), aucune voix. Deux couches :

1. **Le film à l'écran** : 11 scènes de 1 à 2 s générées en code, toutes dans le même habillage
   (petits libellés en police à chasse fixe dans les coins, numéro de scène, code temporel) :
   grille avec ligne de balayage, titre géant, vague 3D de cubes avec une planète, typographie
   cinétique sur deux mots, tableau de bord animé, flux de particules, anneau qui explose,
   carte d'interface avec curseur, formes qui se transforment, écran de fin.
2. **La mise en scène** : un portable sur une table réfléchissante, l'écran remplacé par le film,
   un reflet miroir, la lumière de l'écran qui colore la pièce, un titre incliné qui suit le bord
   de l'écran, puis une fin assombrie.

Les coupes tombent sur les temps de la musique. C'est ce qui donne l'effet « montage pro ».

## Notre version (originale, pas une copie)
`reel.html` refait **la technique**, pas le contenu : couleurs, polices et textes de Zelvora,
scènes à nous, musique synthétisée en Web Audio. Tout est calculé en code : aucune image, aucune
vidéo. Seules les polices du site (`../../fonts/`) sont chargées.

- Le film (1440x900) est dessiné sur un canevas hors écran.
- Le portable est un vrai modèle 3D simple : l'écran est plaqué en perspective exacte avec WebGL,
  le clavier et le châssis sont projetés avec la même matrice de caméra.
- Le reflet est le même portable, symétrique par rapport au plan de la table, flouté et fondu.
- La couleur moyenne de l'écran éclaire le mur et la table à chaque image.
- `draw(frame)` est une fonction pure du numéro d'image : le rendu est identique à chaque fois.
- Les données du tableau de bord sont fictives et marquées comme telles à l'écran.

## Refaire ou modifier la vidéo
Depuis ce dossier (Node 18+, ffmpeg, Playwright) :

```bash
node render.mjs reel.html reel.mp4                    # vidéo complète avec la musique (~2 min)
node render.mjs reel.html planche.jpg --sheet 1       # planche de contrôle, une image par seconde
node render.mjs reel.html still --stills 2.6s,9.6s    # images précises
node ../../.claude/skills/soundtrack/scripts/sync-check.mjs reel.mp4 --cues-file reel.cues.json
```

`reel.html` s'ouvre aussi dans un navigateur : clic pour lire avec le son.

Pour changer :
- **Les scènes et leur durée** : le tableau `SCENES` (une mesure = 2 s à 120 BPM).
- **Le contenu d'une scène** : la fonction `scene…` correspondante (elle reçoit le temps local).
- **La caméra** : `frameCamera` (`yaw` = rotation du portable, `dist` = recul, `target` = cadrage).
- **Le titre** : `overlayTitle`. **La fin** : le bloc `outro` de `draw`.
- **La musique** : `window.SCORE` (accords, batterie, bruitages calés sur les coupes).

Pour un client : remplacer les couleurs `C`, le logo `logoMark` et les textes, garder la structure.

## Dernières vérifications
- 540 images à 30 i/s, 1080x1920, H.264 + AAC.
- Synchronisation : 10 coupes sur 10 à ±100 ms d'un temps fort, sans saut de volume.
