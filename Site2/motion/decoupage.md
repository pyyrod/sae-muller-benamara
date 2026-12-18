# Partie 3 : « Huit », découpage final

Film de 48 s, 1920×1080, 30 i/s. Voix off ElevenLabs (Jules), décor en 3D dans Blender, montage, jury en 3D et typographie dans After Effects.

## Données utilisées

Source : `sources/MMI - réussite BUT1 (2021 à 2025)+ suivi cohortes 2021-2022-2023.pdf`.

| Donnée | Valeur | Où dans le PDF |
|---|---|---|
| Ajournés en BUT1 2021 | 13 sur 57 | page 1, version 1 |
| Inscrits en BUT1 de 2022 à 2025 | 214 (52, 52, 53, 57) | page 1 |
| Ajournés de 2022 à 2025 | 1 (en 2025) | page 1 |
| Départs en cours d'année (« Autres ») | 8 par an, 32 au total | page 1 |
| Dont groupe BT (bac technologique) | 23 (6, 5, 7, 5) | page 1, groupe BT |
| Promo 2022 en BUT2, en BUT3, diplômés | 44, 41, 40 | page 3 |

## Texte de la voix off

Chaque rentrée, une cinquantaine d'étudiants s'installent en première année de MMI. En juin, le jury décide qui passe. En 2021, il en avait ajourné treize. Depuis 2022, sur 214 étudiants, il n'en a ajourné qu'un seul. Pourtant, chaque année, des places se vident avant la fin. Huit en 2022. Huit en 2023. Huit en 2024. Et encore huit en 2025. Trente-deux étudiants, partis avant même le jury. Vingt-trois venaient d'un bac technologique. Ceux qui passent en deuxième année vont presque tous jusqu'au bout : sur quarante-quatre, la promo 2022 compte quarante diplômés. En MMI, le plus dur, c'est de rester jusqu'en juin.

## Plans

| Temps | Plan | Ce qu'on voit |
|---|---|---|
| 0 à 5,6 s | Rentrée (Blender) | Une grande salle dans le noir. Un projecteur s'allume sur l'amphi 2022, les silhouettes en papier se déplient rang par rang. La caméra avance sans s'arrêter jusqu'à la coupe. |
| 5,6 à 16,2 s | Jury (After Effects 3D) | Sous une lampe de bureau, 13 fiches ocre tombent avec le tampon « AJOURNÉ » (2021), la pile part dans l'ombre. Puis les fiches de 2022 à 2025 tombent avec le tampon « BUT2 » pendant que le compteur monte jusqu'à 214. Une seule fiche ocre arrive, « 1 ajourné depuis 2022 ». |
| 16,2 à 27,5 s | Les « huit » (Blender) | Vue large sur les quatre amphis, puis travelling continu de 2022 à 2025. À chaque « huit », 8 silhouettes s'envolent par les fenêtres (Ghost Trail), un grand 8 en papier ocre se déplie devant la fenêtre et le total en bas à gauche passe à 8, 16, 24, 32. |
| 27,5 à 33,9 s | Vue de dessus | La caméra monte au-dessus de la salle, les 32 places vides deviennent des colonnes de lumière ocre, le total devient le grand « 32 ». Sur « vingt-trois », 23 colonnes passent au vert : « 23 sur 32 venaient d'un bac technologique ». |
| 33,9 à 40,5 s | Promo 2022 | La caméra redescend sur l'amphi 2022. Le calendrier du mur passe de BUT1 à BUT2 puis BUT3, quatre silhouettes se couchent, le compteur passe de 44 à 41 puis 40, et les 40 restants reçoivent un diplôme roulé. |
| 40,5 à 48 s | Fin | La salle s'éclaire jusqu'au papier blanc. « le plus dur, c'est de rester jusqu'en juin. » s'écrit à la main, « juin. » en ocre souligné. |

## Fichiers

- `blender/build_salle.py` construit la scène, `blender/rendre_salle.sh` la rend avec l'outil `render_batch` des skills Blender.
- `ae/partie3_huit.jsx` construit tout le projet After Effects (`ae/partie3_huit.aep`) à partir des rendus et des sons.
- `audio/` : voix (`vo_fr.mp3` et ses repères `vo_fr_reperes.json`), musique, bruitages, toutes les variantes dans `audio/variantes/`.
- Version 1 (36 s, décor clair) gardée : `ae/partie3_huit_v1_36s.aep` et `rendu/partie3_huit_v1_36s.mp4`.

## Son

- Voix off à 1 s, musique feutrée à partir de 2 s (son accord final se pose après « juin »).
- Un petit « pop » de carton par silhouette qui se déplie (52 sur l'amphi 2022, un par rang ailleurs), d'après `blender/apparitions.json`.
- Un souffle d'air feutré à chaque mouvement de caméra, doublé d'un grave sourd pour le retour dans la salle, la montée au-dessus des amphis et la descente sur la promo 2022 : `audio/sfx_camera_souffle.mp3` et `sfx_camera_grave.mp3`.
- Feuilles qui se posent sur le bureau du jury, tampons, pliage des 4 silhouettes de la promo 2022, petits « pop » des diplômes.
- Les autres propositions (souffle long, vent léger, ambiance « vent aux fenêtres ») sont dans `audio/variantes/nuit/` pour les échanger si besoin.
