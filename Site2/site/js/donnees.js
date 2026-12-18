// Toutes les données du site, recopiées des PDF du dossier sources/.
// PDF MMI = "MMI - réussite BUT1 (2021 à 2025)+ suivi cohortes 2021-2022-2023.pdf"
// PDF Comparatif = "Comparatif - Réussite en BUT néo-bacheliers 2021 (National_UL_IUTNC).pdf"

// ---------- 1. Le passage BUT1 -> BUT2, de 2021 à 2025 (PDF MMI, page 1) ----------
// pour chaque rentrée : inscrits, partis pendant l'année ("Autres"), admis en BUT2, ajournés
const PASSAGE = {
  annees: [2021, 2022, 2023, 2024, 2025],
  ab: {
    inscrits: [31, 28, 25, 26, 30],
    partis:   [0, 2, 3, 1, 3],
    admis:    [25, 26, 22, 25, 26],
    ajournes: [6, 0, 0, 0, 1],
    surInscrits: [80.6, 92.9, 88.0, 96.2, 86.7],
    surPresents: [80.6, 100, 100, 100, 96.3]
  },
  bt: {
    inscrits: [26, 24, 27, 27, 27],
    partis:   [0, 6, 5, 7, 5],
    admis:    [19, 18, 22, 20, 22],
    ajournes: [7, 0, 0, 0, 0],
    surInscrits: [73.1, 75.0, 81.5, 74.1, 81.5],
    surPresents: [73.1, 100, 100, 100, 100]
  },
  ensemble: {
    inscrits: [57, 52, 52, 53, 57],
    partis:   [0, 8, 8, 8, 8],
    admis:    [44, 44, 44, 45, 48],
    ajournes: [13, 0, 0, 0, 1],
    surInscrits: [77.2, 84.6, 84.6, 84.9, 84.2],
    surPresents: [77.2, 100, 100, 100, 98.0]
  }
};

// ---------- 2. Les 3 promos suivies jusqu'au diplôme (PDF MMI, pages 2, 3 et 4) ----------
const PALIERS = [
  "Inscrits en BUT1",
  "Autorisés à continuer après le BUT1",
  "Présents en BUT2",
  "Autorisés à continuer après le BUT2",
  "Présents en BUT3",
  "Diplômés"
];
const PALIERS_COURTS = ["BUT1", "Fin BUT1", "BUT2", "Fin BUT2", "BUT3", "Diplôme"];

const PROMOS = [
  {
    nom: "2021-2023", page: 2,
    ensemble: [57, 44, 42, 41, 40, 38],
    ab: [31, 25, 23, 22, 21, 20],
    bt: [26, 19, 19, 19, 19, 18],
    // sortis après le BUT1 (dont autorisés à continuer), après le BUT2 (dont autorisés), en BUT3 non diplômés
    sorties: {
      ensemble: { apresBut1: 15, dontAutorises1: 2, apresBut2: 2, dontAutorises2: 1, nonDiplomes: 2 },
      ab: { apresBut1: 8, dontAutorises1: 2, apresBut2: 2, dontAutorises2: 1, nonDiplomes: 1 },
      bt: { apresBut1: 7, dontAutorises1: 0, apresBut2: 0, dontAutorises2: 0, nonDiplomes: 1 }
    }
  },
  {
    nom: "2022-2024", page: 3,
    ensemble: [52, 44, 44, 41, 41, 40],
    ab: [28, 26, 26, 24, 24, 24],
    bt: [24, 18, 18, 17, 17, 16],
    sorties: {
      ensemble: { apresBut1: 8, dontAutorises1: 0, apresBut2: 3, dontAutorises2: 0, nonDiplomes: 1 },
      ab: { apresBut1: 2, dontAutorises1: 0, apresBut2: 2, dontAutorises2: 0, nonDiplomes: 0 },
      bt: { apresBut1: 6, dontAutorises1: 0, apresBut2: 1, dontAutorises2: 0, nonDiplomes: 1 }
    }
  },
  {
    nom: "2023-2025", page: 4,
    ensemble: [52, 44, 41, 40, 38, 37],
    ab: [25, 22, 19, 19, 17, 17],
    bt: [27, 22, 22, 21, 21, 20],
    sorties: {
      ensemble: { apresBut1: 11, dontAutorises1: 3, apresBut2: 3, dontAutorises2: 2, nonDiplomes: 1 },
      ab: { apresBut1: 6, dontAutorises1: 3, apresBut2: 2, dontAutorises2: 2, nonDiplomes: 0 },
      bt: { apresBut1: 5, dontAutorises1: 0, apresBut2: 1, dontAutorises2: 0, nonDiplomes: 1 }
    }
  }
];

// ---------- 3. Comparaison avec le national, néo-bacheliers 2021 (PDF Comparatif, page 1) ----------
// 4 jalons : passage en 2e année, passage en 3e année, réussite en 3 ans, réussite en 3 ou 4 ans
// les écarts sont ceux du PDF (calculés sur les valeurs non arrondies)
const JALONS = ["Passage en 2e année", "Passage en 3e année", "Diplôme en 3 ans", "Diplôme en 3 ou 4 ans"];
const SPECIALITES = [
  { code: "MMI", nom: "MMI", effectifIut: 45, effectifNational: 1725,
    national: [79, 66, 63, 67], iut: [73, 69, 64, 69], ecart: [-5, 3, 2, 2] },
  { code: "IC", nom: "Information-communication", effectifIut: 117, effectifNational: 1358,
    national: [82, 69, 67, 69], iut: [80, 71, 71, 73], ecart: [-2, 2, 4, 3] },
  { code: "INFO", nom: "Informatique", effectifIut: 101, effectifNational: 3812,
    national: [68, 53, 49, 57], iut: [72, 59, 52, 60], ecart: [5, 7, 3, 4] },
  { code: "GEA", nom: "Gestion des entreprises", effectifIut: 131, effectifNational: 8579,
    national: [72, 53, 51, 55], iut: [66, 50, 48, 56], ecart: [-5, -3, -3, 1] },
  { code: "TC", nom: "Techniques de commercialisation", effectifIut: 160, effectifNational: 8944,
    national: [79, 66, 62, 65], iut: [59, 54, 51, 54], ecart: [-20, -12, -11, -11] }
];

// ---------- 4. Les questions du panneau "Trouver un chiffre" ----------
const QUESTIONS = [
  { q: "Combien d'étudiants sont entrés en MMI ?", valeur: "271",
    texte: "inscrits en BUT1 de 2021 à 2025 : 140 du groupe AB (bac général) et 131 du groupe BT (bac techno).",
    source: "PDF MMI, page 1", lien: "#entree" },
  { q: "Combien passent en BUT2 ?", valeur: "83 %",
    texte: "225 inscrits sur 271 passent en BUT2. Si on retire ceux qui sont partis avant le jury, ça fait 94,1 % des présents (225 sur 239).",
    source: "PDF MMI, page 1", lien: "#filtre" },
  { q: "Combien de BT partent pendant la 1re année ?", valeur: "17,6 %",
    texte: "23 BT sur 131 sont partis avant le jury. Chez les AB, c'est 9 sur 140, soit 6,4 %.",
    source: "PDF MMI, page 1", lien: "#filtre" },
  { q: "Combien d'ajournés en BUT1 ?", valeur: "14",
    texte: "ajournés en cinq ans : 7 AB et 7 BT. 13 d'entre eux sont de la rentrée 2021.",
    source: "PDF MMI, page 1", lien: "#filtre" },
  { q: "Quelle promo a le plus de diplômés ?", valeur: "76,9 %",
    texte: "pour la promo 2022-2024 : 40 diplômés sur 52 inscrits. La promo 2021-2023 est à 66,7 % et la promo 2023-2025 à 71,2 %.",
    source: "PDF MMI, pages 2 à 4", lien: "#diplome" },
  { q: "Combien partent après le BUT1 ?", valeur: "34",
    texte: "étudiants sur 161, dans les trois promos suivies, ne sont plus là en BUT2 (21,1 %), ajournés compris. Après le BUT2, il n'en part plus que 8.",
    source: "PDF MMI, pages 2 à 4", lien: "#diplome" },
  { q: "Quel écart entre AB et BT au diplôme ?", valeur: "2,5 points",
    texte: "Sur les trois promos, 72,6 % des AB sont diplômés en 3 ans (61 sur 84) et 70,1 % des BT (54 sur 77).",
    source: "PDF MMI, pages 2 à 4", lien: "#diplome" },
  { q: "MMI Nancy fait-il mieux que le national ?", valeur: "64 %",
    texte: "de diplômés en 3 ans à Nancy, contre 63 % en France (néo-bacheliers 2021). En passage en 2e année, Nancy est en dessous : 73 % contre 79 %.",
    source: "PDF Comparatif, page 1", lien: "#national" }
];
