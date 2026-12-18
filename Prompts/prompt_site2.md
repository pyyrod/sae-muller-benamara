On passe maintenant à la **version finale (« pièce maîtresse »)** du site web pour la **SAE 303 (Progression dans le BUT MMI — IUT Nancy-Charlemagne)**.
Je veux que ce site réunisse la **Partie 1 (Data-viz JS interactive)** et la **Partie 2 (Visualisation SVG figurative)** dans une expérience web mémorable, fluide et digne d'un studio de design éditorial (niveau Awwwards).

Je joins une **image de référence visuelle** : c'est exactement cette direction artistique que je veux adapter à notre sujet.

---

### 1. Accessibilité, Logique & Effet « Choc » sur les données (Priorité absolue)
Le site ne doit pas seulement être beau : il doit être **parfaitement logique, accessible et redoutablement efficace** pour lire les données, tout en **choquant / marquant l'utilisateur** par son originalité :
* **Logique & clarté de parcours** : L'utilisateur doit comprendre immédiatement où il est et ce qu'il lit (progression chronologique fluide : *Entrée en BUT1 → Filtre de 1re année → Trajectoire vers le diplôme en BUT3 → Comparatif National*).
* **Accessibilité irréprochable** : Contrastes forts (bleu cobalt `#083AA8` / anthracite `#141414` sur crème `#EDE0CC`, et crème/blanc sur cobalt), navigation clavier complète, attributs `aria-label` sur les SVG/contrôles, textes lisibles sans effort, 100 % responsive.
* **Accès efficace + Effet « choc » original** :
  * L'utilisateur doit pouvoir accéder à **n'importe quel chiffre exact en 1 clic ou 1 survol**, sans jamais chercher.
  * Mais la mise en scène doit **retourner ses certitudes** : par exemple via un **interrupteur « Illusion vs Réalité »** (bascule spectaculaire entre *Taux sur inscrits* et *Taux sur présents* qui fait bondir la courbe BT à **`100 %`** quatre ans de suite), un **simulateur de cohorte interactif** (voir en direct les `57` ou `52` silhouettes se filtrer ou disparaître au fil des semestres), ou des **nœuds de connexion cliquables** (comme sur l'image jointe) qui ouvrent instantanément la donnée clé cachée derrière le chiffre brut.

---

### 2. Direction Artistique & Anti-« AI Slop » (d'après l'image jointe)
Inspire-toi directement de l'image jointe pour l'esthétique globale :
* **Palette bicolore tranchée & texturée** :
  * Un **bleu cobalt profond** (`#083AA8` / `#003399`) et un **sable / crème chaud** (`#EDE0CC` / `#F2E5D0`), avec un **grain papier / texture risographie subtile** (filtre SVG `feTurbulence` léger ou grain CSS) pour donner une vraie matière d'impression.
  * Aucun autre arc-en-ciel de couleurs : le contraste bleu cobalt / crème (et du blanc/anthracite ponctuel) doit tout porter.
* **Typographie éditoriale mixte** :
  * Associe une sans-serif géométrique serrée (`tracking-tight`, ex. *Plus Jakarta Sans* ou *DM Sans*) à un **serif éditorial élégant en italique** (ex. *Instrument Serif* ou *Newsreader*) pour mettre en valeur certains mots-clés dans les grands titres (exactement comme *"agent"* ou *"smarter"* sur l'image de référence).
* **Hero & Motif signature** :
  * Crée un **Hero immersif** dans l'esprit de l'image : fond bleu cobalt en haut, horizon courbé vers le fond sable, avec des **anneaux concentriques texturés / particulaires animés** (en Canvas ou SVG) et une silhouette au centre symbolisant le parcours de l'étudiant en BUT MMI.
  * Utilise des **lignes de connexion géométriques fines (`1px`)** avec petits nœuds/points pour relier les chiffres clés à un panneau central (comme dans la seconde moitié de l'image).
* **Règles strictes anti-« AI Slop »** :
  * **STRICTEMENT INTERDIT** : les dégradés violet/bleu/cyan, les blobs flous en arrière-plan, le glassmorphism (`backdrop-blur`), les ombres portées diffuses (`box-shadow` partout), les grilles de 3 cartes identiques avec icônes dans des carrés arrondis, les coins trop arrondis, les emojis dans les titres, le jargon marketing creux.
  * **À la place** : boutons rectangulaires francs (`0–2px` de radius), bordures nettes `1px`, alignements asymétriques maîtrisés, beaucoup d'espace négatif et de respiration.

---

### 3. Partie 1 — Data-viz JS sur-mesure & interactive
* Utilise **D3.js** (ou Chart.js entièrement stylisé dans la palette cobalt / sable, sans look par défaut) pour des graphiques **fluides, animés au scroll et interactifs** :
  1. **Trajectoire des 3 cohortes MMI (`2021-2023`, `2022-2024`, `2023-2025`)** : de l'inscription en BUT1 jusqu'au diplôme en BUT3 (`66,7 %`, `76,9 %`, `71,2 %`), avec filtre interactif **Groupe AB / Groupe BT / Ensemble** et détail des sorties à chaque palier.
  2. **Le filtre de 1re année (`2021–2025`)** : bascule fluide entre **taux sur inscrits** et **taux sur présents** (révélant le `100 %` des BT présents de 2022 à 2025 vs les `17,6 %` de sorties avant jury).
  3. **MMI Nancy-Charlemagne vs autres spécialités de l'IUT vs National (`néo-bacheliers 2021`)** : mise en scène du paradoxe du départ (`73 %` vs `79 %` en 2e année) qui finit au-dessus du national au diplôme (`64 %` vs `63 %` en 3 ans, `69 %` vs `67 %` en 3–4 ans).
* Ajoute des **infobulles éditoriales sur-mesure** (fond cobalt ou crème, bordure `1px`, pas de tooltip natif moche) et des compteurs animés discrets au scroll.

---

### 4. Partie 2 — SVG figuratif immersif (style gravure / cobalt & sable)
* Intègre le SVG figuratif de la Partie 2 (réalisé/raffiné dans **Adobe Illustrator** via ton MCP Adobe dans la palette cobalt & sable, ou enrichi en SVG interactif) directement dans le récit de la page :
  * Tu peux également, si tu le souhaites, utiliser **Gemini dans ton navigateur** pour générer des images ou des bases SVG créatives (que tu peux ensuite vectoriser/affiner proprement dans Illustrator ou intégrer directement).
  * Par exemple, les **silhouettes réelles d'une promotion MMI** (`57` étudiants en 2021-2023 ou `52` en 2023-2025, ou les `271` inscrits cumulés) qui réagissent au survol / au clic ou au scroll (**scrollytelling**), permettant de filtrer visuellement AB vs BT, Admis, Ajournés (`7` et `7`) et Sorties.
  * Chaque couche du SVG doit rester proprement structurée (`illustrator/` + `svg/`).

---

### 5. Données & Organisation
* Toutes les données doivent provenir **exclusivement** des fichiers réels dans `sources/` (`MMI - réussite BUT1 (2021 à 2025)+ suivi cohortes 2021-2022-2023.pdf`, `Comparatif - Réussite en BUT néo-bacheliers 2021 (National_UL_IUTNC).pdf`, `Présentation Réussite en BUT1 + Suivi de cohortes (2021 à 2025).pdf` et les 2 `.xlsx`).
* Place cette nouvelle version dans un dossier dédié propre (ex. `site-final/` ou mets à jour `site/` proprement sans casser l'organisation avec `illustrator/` et `svg/`).

### Étape 1 avant de coder
Commence par me proposer **l'architecture complète de la page** (sections, logique de navigation, mécanisme d'accès choc aux données, choix des graphiques Partie 1 et mise en scène du SVG Partie 2 dans le style de l'image jointe) pour que je valide avant que tu te lances.
