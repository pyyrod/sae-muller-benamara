# Partie 3 : propositions de motion design

Format commun : 1920×1080, 25 i/s, 32 à 37 s. Palette reprise du site : papier `#F8F7F4`, encre `#1A1A1A`, vert `#2F5D50`, ocre `#C9822B`.
`Hand Drawn` sur un calque d'effets tout en haut de la compo master, avec le temps postérisé à 12 i/s pour l'effet image par image. Les rendus Blender sont faits en ligne (Line Art / Freestyle) sur shader papier, pour ne pas jurer avec le dessin.

Rien n'a été généré : ni audio, ni Blender, ni After Effects.

---

## Proposition 1 : « L'escalier »

### Idée et parti pris
On suit les 3 promos MMI entrées en 2021, 2022 et 2023 jusqu'au diplôme. Le BUT devient un escalier de trois volées. La hauteur de chaque volée est proportionnelle au nombre d'étudiants perdus à cette étape, ce qui donne une première volée monumentale et deux petites marches derrière.

| Étape | 2021 | 2022 | 2023 | Total |
|---|---|---|---|---|
| Inscrits en BUT1 | 57 | 52 | 52 | **161** |
| Sortis après le BUT1 | 15 | 8 | 11 | **34** |
| Sortis après le BUT2 | 2 | 3 | 3 | **8** |
| En BUT3 non diplômés | 2 | 1 | 1 | **4** |
| Diplômés en 3 ans | 38 | 40 | 37 | **115 (71 %)** |

Source : `MMI - réussite BUT1…pdf`, pages 2 à 4. 34 des 46 départs (74 %) ont lieu après la première année.
Lecture voulue : la difficulté est concentrée sur une seule marche. Une fois en 2e année, on va presque toujours au bout.

### Voix off (≈ 75 mots, 36 s)

| Temps | Texte | Intention |
|---|---|---|
| 0:00 – 0:06 | On a suivi trois promos de MMI, de la première rentrée jusqu'au diplôme. Cent soixante et un étudiants. | Posé, proche, comme si on montrait un carnet. |
| 0:06 – 0:09 | *(silence 1 s)* Le BUT, ça fait trois marches. | Simple, presque souriant. |
| 0:09 – 0:17 | Après la première, trente-quatre ne sont plus là. | Ralenti, grave, on laisse respirer le chiffre. |
| 0:17 – 0:23 | Après la deuxième, huit. Pendant la troisième, quatre. | Plus léger, enchaîné. |
| 0:23 – 0:30 | Presque tout se joue la première année. Une fois en deuxième année, on va quasiment toujours au bout. | Explicatif, chaleureux. |
| 0:30 – 0:36 | À l'arrivée, cent quinze diplômés. Sept sur dix. | Lent, posé, fin ouverte. |

### Découpage

| Plan | Temps | Image et caméra | Lumière | Outil |
|---|---|---|---|---|
| P1 | 0:00 – 0:06 | Feuille vierge dans le noir. 161 silhouettes se dessinent au pied d'un mur flou. Travelling arrière lent, caméra basse. Le chiffre 161 s'écrit à la main. | Une douche de lumière zénithale, le reste dans l'ombre. | AE (silhouettes `.ai`, Trim Paths) |
| P2 | 0:06 – 0:09 | La caméra bascule vers le haut et révèle l'escalier : une première volée immense, deux petites au-dessus. | Rim Light qui suit les arêtes des marches au fur et à mesure qu'elles se dessinent. | Blender (escalier, passe Line Art + profondeur) |
| P3 | 0:09 – 0:17 | Long plan grue qui monte avec la foule. 34 silhouettes décrochent, glissent en arrière et restent en contour ocre sur les marches. Premier plan de croquis au crayon en parallaxe. | La lumière baisse sur ceux qui décrochent. | Blender (caméra) + AE (silhouettes calées sur la caméra exportée) |
| P4 | 0:17 – 0:23 | La caméra accélère sur les deux petites volées. 8 puis 4 silhouettes s'arrêtent. | Lumière plus chaude, ombres portées courtes. | Blender + AE |
| P5 | 0:23 – 0:30 | Rotation de la caméra jusqu'à la vue de profil : l'escalier se lit comme une falaise suivie d'un plateau. | Contre-jour, Glow sur le plateau. | Blender |
| P6 | 0:30 – 0:36 | Sur le plateau, 115 silhouettes en vert. « 115 » puis « 7 sur 10 » s'écrivent. Travelling arrière : l'escalier redevient un simple trait sur la feuille. | La lumière envahit le cadre, puis retour au papier. | AE |

### Presets Eje in Motion
- `Hand Drawn` : calque d'effets global, pour tout le film.
- `Trim Paths` : apparition des silhouettes, des chiffres et des arêtes.
- `Rim Light` : arêtes de l'escalier en P2 et P5.
- `Ghost Trail` : les 34 silhouettes qui décrochent en P3.
- `Textures` + `Noise` : grain papier sur le fond et sur la passe Blender.
- `Halftone` : ombres portées de l'escalier.
- `Glow` : plateau d'arrivée en P5 et P6.
- Pas de rupture numérique : le récit est continu.

### Son (ElevenLabs)
- `amb_nappe_salle_vide` : nappe grave et feutrée, qui monte légèrement à chaque volée.
- `sfx_crayon_trait_01..04` : traits de crayon légers sur chaque chiffre écrit.
- `sfx_pas_pierre_doux` : pas étouffés pendant la montée, qui se raréfient.
- `sfx_papier_glisse` : sur les silhouettes qui décrochent en P3.
- `sfx_resonance_bois` : une seule résonance douce sur « Sept sur dix ».

---

## Proposition 2 : « Huit chaises vides »  ⭐ recommandée

### Idée et parti pris
Le chiffre le plus étonnant des sources : en BUT1 MMI, de 2022 à 2025, il y a exactement **8 départs chaque année**, et **un seul ajourné en quatre ans**.

| Année | Inscrits | Passent en BUT2 | Ajournés | Partis en cours d'année |
|---|---|---|---|---|
| 2022 | 52 | 44 | 0 | **8** |
| 2023 | 52 | 44 | 0 | **8** |
| 2024 | 53 | 45 | 0 | **8** |
| 2025 | 57 | 48 | 1 | **8** |
| Total | **214** | **181** | **1** | **32** |

Source : `MMI - réussite BUT1…pdf`, page 1 (« Autres » = démissions, réorientations, abandons). Sur les présents, le passage est de 100 % en 2022, 2023 et 2024, puis 98 % en 2025.
Renversement assumé : on s'attend à un film sur l'échec aux examens, on montre que le jury ne recale presque personne et que tout se perd avant, dans les places qui se vident.

### Voix off (≈ 70 mots, 36 s)

| Temps | Texte | Intention |
|---|---|---|
| 0:00 – 0:05 | Chaque rentrée, une cinquantaine d'étudiants s'assoient en première année de MMI. | Calme, descriptif, presque chaleureux. |
| 0:05 – 0:13 | En juin, le jury décide qui passe. Depuis 2022, sur deux cent quatorze étudiants, il n'a ajourné qu'une seule personne. | Montée légère, appui sur « une seule ». |
| 0:13 – 0:24 | Pourtant, chaque année, des places restent vides. Huit en 2022. Huit en 2023. Huit en 2024. Encore huit en 2025. | Régulier comme un métronome, une respiration entre chaque « huit ». |
| 0:24 – 0:29 | Trente-deux étudiants partis avant le jury. | Ralenti, sans dramatiser. |
| 0:29 – 0:36 | En MMI, le risque se trouve avant les examens. | Posé, dernier mot qui reste en l'air. |

### Découpage

| Plan | Temps | Image et caméra | Lumière | Outil |
|---|---|---|---|---|
| P1 | 0:00 – 0:05 | Un amphi dessiné en perspective, vu du fond et en hauteur. Travelling avant lent. Les sièges se remplissent de silhouettes au crayon. | Lumière de fin d'après-midi par les fenêtres, ombres longues sur les gradins. | Blender (amphi, Line Art, passes ombre et profondeur) + AE (silhouettes) |
| P2 | 0:05 – 0:13 | Contre-champ en contre-plongée sur la table du jury. Un tampon « BUT2 » s'abat en rafale sur des fiches qui défilent. Sur « une seule », une fiche ocre s'isole, mise au point sur elle. Compteur 214 qui se fige sur 1. | Lampe de bureau, contraste fort, le reste dans le noir. | AE 3D (fiches en plans multiples, profondeur de champ) |
| P3 | 0:13 – 0:24 | Retour dans l'amphi, cadre fixe. Quatre années en raccord : une page de calendrier se tourne (2022, 2023, 2024, 2025). À chaque « huit », 8 silhouettes se lèvent et s'effacent, leurs sièges restent vides. | La salle s'assombrit un peu plus à chaque année, une douche de lumière reste sur chaque siège vide. | Blender (amphi) + AE (silhouettes, lumières spot 3D) |
| P4 | 0:24 – 0:29 | La caméra monte jusqu'à la vue de dessus. Les 32 sièges vides des quatre années se superposent et forment un trou dans la feuille. | Lumière zénithale, ombres en trame. | Blender (caméra) + AE |
| P5 | 0:29 – 0:36 | La caméra plonge vers la porte du fond de l'amphi, entrouverte. La phrase s'écrit à la main sur le papier. Fondu au blanc papier. | Lumière qui passe par la porte, seule source à la fin. | Blender + AE |

### Presets Eje in Motion
- `Hand Drawn` : calque d'effets global.
- `Trim Paths` : silhouettes, chiffres, phrase finale.
- `Ghost Trail` : les 8 silhouettes qui partent à chaque année (P3).
- `Rim Light` : contours des sièges vides et de la porte.
- `Glow` : faisceau de la porte en P5.
- `Halftone` : ombres de la vue de dessus (P4).
- `Textures` + `Noise` : grain papier global.
- Rupture ponctuelle : `RGB Displacement` très léger, 4 images seulement, sur la fiche ocre « une seule » (P2), pour marquer l'anomalie.

### Son (ElevenLabs)
- `amb_amphi_rumeur` : rumeur d'amphi très lointaine, qui s'amincit à chaque année.
- `amb_nappe_tonale` : nappe douce sous toute la voix.
- `sfx_tampon_feutre` : tampons étouffés en rafale (P2), volume bas.
- `sfx_clic_bois_huit` : un clic boisé discret sur chaque « huit », calé à l'image près.
- `sfx_siege_rabat` : siège qui se relève doucement, une fois par année.
- `sfx_page_calendrier` : page qui tourne entre les années.
- `sfx_porte_air` : souffle d'air quand la porte s'entrouvre en P5.

---

## Proposition 3 : « Deux bacs, la même arrivée »

### Idée et parti pris
On compare les bacs généraux (AB) et les bacs technologiques (BT). Dans la plupart des spécialités de l'IUT, l'écart est énorme. En MMI, il n'existe presque pas.

| Spécialité | Écart moyen AB − BT au diplôme (3 cohortes) |
|---|---|
| INFO | 30 pts |
| TC | 25 pts |
| GEA | 16 pts |
| IC | 14 pts |
| **MMI** | **3 pts** |

Compléments MMI : 131 BT sur 271 inscrits en BUT1 de 2021 à 2025 (48 %). Passage en BUT2 sur les présents : 95 % pour les AB, 94 % pour les BT. Cohorte 2021 : 69 % de diplômés chez les BT contre 65 % chez les AB.
Sources : `Présentation…pdf` pages 8 et 21, `MMI - réussite BUT1…pdf` pages 1 et 2.
Exagération : chaque spécialité est une paire de chemins. La profondeur du ravin entre les deux chemins est proportionnelle à l'écart. En MMI, les deux chemins se touchent.

### Voix off (≈ 80 mots, 34 s)

| Temps | Texte | Intention |
|---|---|---|
| 0:00 – 0:05 | À l'IUT, le bac qu'on a passé pèse lourd sur la suite. | Neutre, constat. |
| 0:05 – 0:13 | En informatique, entre un bac général et un bac techno, il y a trente points d'écart au diplôme. En commerce, vingt-cinq. | Un peu plus tendu, rythme qui s'accélère. |
| 0:13 – 0:17 | En MMI, trois. | Court. Silence d'une seconde après. |
| 0:17 – 0:27 | Presque un étudiant sur deux arrive chez nous avec un bac techno. Et quand ils sont là en première année, ils passent comme les autres : quatre-vingt-quatorze pour cent, contre quatre-vingt-quinze. | Chaleureux, fier sans en faire trop. |
| 0:27 – 0:34 | En MMI, les deux chemins arrivent au même endroit. | Lent, apaisé. |

### Découpage

| Plan | Temps | Image et caméra | Lumière | Outil |
|---|---|---|---|---|
| P1 | 0:00 – 0:05 | Paysage de papier vu du ciel. Cinq paires de chemins partent d'un même horizon, chaque nom de spécialité écrit à la main. | Soleil rasant, ombres très longues. | Blender (terrain Line Art) |
| P2 | 0:05 – 0:13 | Survol d'INFO puis de TC : entre les deux chemins, le sol s'ouvre en ravin. Les silhouettes ocre (BT) glissent vers le fond. | La lumière refroidit, brume dans les ravins. | Blender (ravins, brume volumétrique) + AE (silhouettes) |
| P3 | 0:13 – 0:17 | La caméra s'arrête au-dessus de MMI : les deux chemins se touchent presque. Plan fixe. | Rim Light chaud sur les bords. | Blender |
| P4 | 0:17 – 0:27 | Caméra au sol, entre les deux chemins. Silhouettes vertes (AB) et ocre (BT) marchent au même pas. « 95 » et « 94 » flottent en 3D, en parallaxe. | Contre-jour doux, ombres portées parallèles. | AE 3D (caméra, plans multiples) |
| P5 | 0:27 – 0:34 | Grue vers le haut : les deux chemins rejoignent le même plateau éclairé. Derrière, flous, les ravins des autres spécialités. | Glow sur le plateau, profondeur de champ forte. | Blender + AE |

### Presets Eje in Motion
- `Hand Drawn` : calque d'effets global.
- `Trim Paths` : tracé des chemins et des noms.
- `Ghost Trail` : silhouettes qui glissent dans les ravins (P2).
- `Rim Light` : bords des chemins MMI (P3).
- `Halftone` : ombre des ravins.
- `Glow` : plateau d'arrivée.
- `Textures` + `Noise` : grain papier global.
- Rupture ponctuelle : `Dither` très léger sur les ravins d'INFO et TC, pour les rendre plus froids.

### Son (ElevenLabs)
- `amb_vent_plaine` : vent léger sur un paysage ouvert.
- `amb_nappe_tonale` : nappe qui se resserre au moment de MMI.
- `sfx_crayon_trait` : tracé des chemins et des noms.
- `sfx_gravier_doux` : pas sur les chemins en P4, deux rythmes qui finissent par se caler.
- `sfx_air_ravin` : souffle grave et discret dans les ravins.
- `sfx_resonance_bois` : une seule résonance sur « trois ».

---

## Commun aux trois propositions

### Voix off
- Voix française native, entre 20 et 30 ans, timbre chaud, micro proche, débit un peu en dessous du normal.
- Choisie dans la bibliothèque ElevenLabs (on te dira laquelle avant de générer), sans effet radio ou pub.
- Les silences du tableau sont écrits dans le texte pour que la voix les respecte, puis retouchés si besoin dans After Effects.
- Une seule génération après validation du texte, puis transcription pour récupérer le timecode de chaque mot et caler les plans.

### Mixage
- Voix à −14 LUFS environ, ambiances 18 à 24 dB sous la voix, micro-sons entre les deux.
- Les ambiances plus longues que la durée maximale d'un son ElevenLabs sont bouclées en fondu enchaîné.
- Aucun whoosh, aucun impact, aucun son de banque reconnaissable.

### Organisation
- `motion/audio/` : `vo_fr.mp3`, puis `amb_*.mp3` et `sfx_*.mp3`.
- `motion/blender/` : `decor.blend`, `rendus/` (séquences PNG : ligne, ombre, profondeur), `camera.jsx` (caméra exportée vers After Effects).
- `motion/assets/` : `silhouettes.ai`, `chiffres.ai`, `textures.psd`, calques nommés.
- `motion/ae/` : `partie3.aep` avec `00_MASTER`, `P1` à `P6`, `_CAMERA`, `_AUDIO`, `FX_HandDrawn`.

### Point d'honnêteté sur les données
- Les redoublants de BUT1 sont comptés comme « sortis » dans le suivi de cohortes : les départs de la proposition 1 sont un peu surestimés (signalé page 22 de la présentation).
- Les 8 départs par an de la proposition 2 viennent de la colonne « Autres » (démissions, réorientations, abandons), pas d'un échec au jury.
