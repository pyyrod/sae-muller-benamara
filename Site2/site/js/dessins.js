// Les dessins faits sur Illustrator (svg/) : on les charge dans la page,
// puis on les fait bouger. Le script ne dessine rien, il déplace et cache des éléments.

// ---------- charger un SVG dans un bloc ----------
// Illustrator écrit les "_" des noms en "_x5F_" : on remet les vrais noms dans data-nom,
// et on enlève les id pour pouvoir mettre deux fois le même dessin dans la page.
// ouvert par un double-clic (file://), le navigateur refuse fetch :
// on charge alors une copie des SVG écrite dans js/dessins-svg.js par le script Illustrator
let copieSvg = null;
function chargerCopie() {
  copieSvg = copieSvg || new Promise((ok, ko) => {
    const script = document.createElement("script");
    script.src = "js/dessins-svg.js";
    script.onload = ok; script.onerror = ko;
    document.head.appendChild(script);
  });
  return copieSvg;
}

async function lireSvg(chemin) {
  if (location.protocol !== "file:") {
    try { return await (await fetch(chemin)).text(); } catch (e) { /* on passe à la copie */ }
  }
  await chargerCopie();
  return DESSINS[chemin];
}

async function chargerSvg(bloc) {
  bloc.innerHTML = await lireSvg(bloc.dataset.svg);
  const svg = bloc.querySelector("svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.removeAttribute("x"); svg.removeAttribute("y");
  bloc.querySelectorAll("[id]").forEach(el => {
    el.dataset.nom = el.id.replace(/_x5F_/g, "_");
    el.removeAttribute("id");
  });
  return svg;
}

// le disque : ses dimensions dans Illustrator
const DISQUE = { largeur: 1600, hauteur: 760, cx: 800, cy: 470, aplati: 0.34, rayon0: 165, pas: 118 };

// =====================================================================
// 1. LE DISQUE DU HAUT : survol d'un anneau = la rentrée s'allume
// =====================================================================
function preparerDisqueHero(svg) {
  const figure = document.getElementById("disque-hero");
  const bloc = figure.querySelector(".disque-svg");
  const bulle = document.getElementById("bulle-disque");
  const anneaux = PASSAGE.annees.map(an => svg.querySelector(`[data-nom="Rentree_${an}"]`));
  const boutons = figure.querySelectorAll(".rentrees button");

  function allumer(k, x, y) {
    figure.classList.toggle("choisi", k !== null);
    anneaux.forEach((a, i) => a.classList.toggle("allume", i === k));
    boutons.forEach((b, i) => b.classList.toggle("allume", i === k));
    if (k === null) { bulle.classList.remove("visible"); return; }
    const an = PASSAGE.annees[k];
    bulle.innerHTML = `<b>Rentrée ${an}</b><br>${PASSAGE.ensemble.inscrits[k]} inscrits : ${PASSAGE.ab.inscrits[k]} AB, ${PASSAGE.bt.inscrits[k]} BT`;
    bulle.style.left = x + "px";
    bulle.style.top = y + "px";
    bulle.classList.add("visible");
  }

  // de la souris à l'anneau : on "redresse" la perspective et on mesure la distance au centre
  bloc.addEventListener("pointermove", e => {
    const r = svg.getBoundingClientRect();
    const vx = (e.clientX - r.left) / r.width * DISQUE.largeur;
    const vy = (e.clientY - r.top) / r.height * DISQUE.hauteur;
    const distance = Math.hypot(vx - DISQUE.cx, (vy - DISQUE.cy) / DISQUE.aplati);
    const k = Math.round((distance - DISQUE.rayon0) / DISQUE.pas);
    const proche = Math.abs(distance - (DISQUE.rayon0 + k * DISQUE.pas)) < 58;
    const f = figure.getBoundingClientRect();
    allumer(k >= 0 && k < 5 && proche ? k : null, e.clientX - f.left, e.clientY - f.top);
  });
  bloc.addEventListener("pointerleave", () => allumer(null));

  // les boutons sous le disque font la même chose (clavier, écran tactile)
  boutons.forEach((bouton, k) => {
    const montrer = () => {
      const r = svg.getBoundingClientRect(), f = figure.getBoundingClientRect();
      const rayon = DISQUE.rayon0 + k * DISQUE.pas;
      const x = r.left - f.left + DISQUE.cx / DISQUE.largeur * r.width;
      const y = r.top - f.top + (DISQUE.cy - rayon * DISQUE.aplati) / DISQUE.hauteur * r.height;
      allumer(k, x, y);
    };
    bouton.addEventListener("click", montrer);
    bouton.addEventListener("focus", montrer);
    bouton.addEventListener("mouseenter", montrer);
    bouton.addEventListener("blur", () => allumer(null));
    bouton.addEventListener("mouseleave", () => allumer(null));
  });
}

// =====================================================================
// 2. LE DISQUE DU RÉCIT : les 271 étudiants se rangent
// =====================================================================
const scene = { etudiants: [], etiquettes: null, bloc: null };

function preparerDisqueScene(svg) {
  scene.bloc = document.getElementById("disque-scene");
  scene.etiquettes = document.getElementById("etiquettes-scene");
  // dans le récit, on recadre le dessin sur les anneaux (on n'a pas besoin du ciel)
  const CADRE = { x: 60, y: 130, l: 1480, h: 620 };
  svg.setAttribute("viewBox", `${CADRE.x} ${CADRE.y} ${CADRE.l} ${CADRE.h}`);

  // chaque étudiant a trois dessins, faits dans Illustrator avec le même numéro :
  //   d_<rentrée>_<ab|bt>_<a|j|p>_<n> : son amas de traits dans l'anneau
  //   s_<rentrée>_<ab|bt>_<a|j|p>_<n> : sa silhouette, déjà à sa place dans le rangement
  //   k_<rentrée>_<n>                 : sa chaise vide (seulement pour ceux qui partent)
  const centre = el => { const b = el.getBBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  svg.querySelectorAll('[data-nom^="d_"]').forEach(el => {
    const [, an, groupe, etat, n] = el.dataset.nom.split("_");
    const silhouette = svg.querySelector(`[data-nom="s_${an}_${groupe}_${etat}_${n}"]`);
    scene.etudiants.push({
      amas: el, silhouette, an: +an, groupe, etat,
      chaise: svg.querySelector(`[data-nom="k_${an}_${n}"]`),
      depart: centre(el), place: centre(silhouette)
    });
  });

  // ceux qui partent pendant l'année descendent sur une dernière ligne, AB à gauche, BT à droite
  const ECART = 21, MILIEU = 46;
  ["ab", "bt"].forEach(groupe => {
    const sens = groupe === "ab" ? -1 : 1;
    scene.etudiants.filter(e => e.groupe === groupe && e.etat === "p").forEach((e, j) => {
      e.bas = { x: DISQUE.cx + sens * (MILIEU + (j + 0.5) * ECART), y: 700 };
      e.rangBas = j;
    });
  });
  // le rang de chacun depuis le milieu de sa ligne : l'onde part du centre vers les bords
  scene.etudiants.forEach(e => e.rang = Math.round((Math.abs(e.place.x - DISQUE.cx) - MILIEU) / ECART));

  // les étiquettes en HTML, placées en % du dessin
  const pos = (x, y) => `left:${(x - CADRE.x) / CADRE.l * 100}%;top:${(y - CADRE.y) / CADRE.h * 100}%`;
  let html = `<span class="etiquette grande" style="${pos(470, 160)}">Groupe AB, 140</span>
              <span class="etiquette grande" style="${pos(1130, 160)}">Groupe BT, 131</span>`;
  PASSAGE.annees.forEach((an, ligne) => {
    html += `<span class="etiquette" style="${pos(DISQUE.cx, 215 + ligne * 82)}">${an}</span>`;
  });
  html += `<span class="etiquette grande jury" style="${pos(DISQUE.cx, 655)}">Partis pendant l'année : 9 AB, 23 BT</span>`;
  scene.etiquettes.innerHTML = html;
  etapeDisque("anneaux");
  pret(scene.bloc);
}

// on active les transitions seulement une fois le premier état posé (sinon tout s'anime au chargement)
function pret(bloc) {
  requestAnimationFrame(() => requestAnimationFrame(() => bloc.classList.add("pret")));
}

// les 4 étapes : "anneaux", "groupes" (rangement), "jury" (fin de BUT1), "bt" (on regarde les BT)
function etapeDisque(nom) {
  const range = nom !== "anneaux";
  const jury = nom === "jury" || nom === "bt";
  scene.bloc.classList.toggle("range", range);
  scene.etiquettes.classList.toggle("visible", range);
  scene.etiquettes.classList.toggle("avec-jury", jury);

  scene.etudiants.forEach(e => {
    // onde du centre vers les bords : 12 ms par place, 380 ms au plus
    const onde = Math.min(e.rang * 12, 380);
    // les départs tombent un par un : 18 ms d'écart, 420 ms au plus
    const chute = Math.min(e.rangBas * 18, 420) || 0;
    const part = jury && e.etat === "p";

    // 1. l'amas de traits file vers la place de sa silhouette en rétrécissant, et s'efface
    const versPlace = `translate(${e.place.x - e.depart.x}px, ${e.place.y - e.depart.y}px) scale(.3)`;
    e.amas.style.transform = range ? versPlace : "none";
    e.amas.style.opacity = range ? 0 : 1;
    e.amas.style.transitionDelay = range ? onde + "ms" : "0ms";

    // 2. la silhouette arrive à sa place 300 ms plus tard, en montant de 10 unités
    let x = 0, y = range ? 0 : 10;
    if (part) { x = e.bas.x - e.place.x; y = e.bas.y - e.place.y; }
    e.silhouette.style.transform = `translate(${x}px, ${y}px)`;
    e.silhouette.style.opacity = range ? (nom === "bt" && e.groupe === "ab" ? 0.3 : 1) : 0;
    e.silhouette.style.transitionDelay = !range ? "0ms" : jury ? (part ? chute : 0) + "ms" : (onde + 300) + "ms";
    e.silhouette.classList.toggle("ajourne", jury && e.etat === "j");

    // 3. la chaise vide apparaît quand sa silhouette a quitté la ligne
    if (e.chaise) {
      e.chaise.style.opacity = jury ? (nom === "bt" && e.groupe === "ab" ? 0.3 : 1) : 0;
      e.chaise.style.transform = jury ? "none" : "scale(.85)";
      e.chaise.style.transitionDelay = jury ? (chute + 250) + "ms" : "0ms";
    }
  });
}

// =====================================================================
// 3. LES PHOTOS DE CLASSE
// =====================================================================
const photos = []; // une entrée par promo : la liste des étudiants avec leur chaise et leur diplôme

function preparerPhoto(svg, numero) {
  svg.setAttribute("viewBox", "40 78 1120 352"); // on recadre sur les trois rangs
  const liste = [];
  svg.querySelectorAll('[data-nom^="e_"]').forEach(el => {
    // e_<promo>_<ab|bt>_f<étape>_<numéro>
    const [, an, groupe, f, n] = el.dataset.nom.split("_");
    liste.push({
      corps: el, groupe, fin: +f.slice(1), numero: +n,
      chaise: svg.querySelector(`[data-nom="c_${an}_${n}"]`),
      diplome: svg.querySelector(`[data-nom="r_${an}_${n}"]`)
    });
  });
  // Illustrator a placé les étudiants en 3 rangs, de gauche à droite, dans l'ordre des numéros :
  // la place dans le rang sert à décaler un peu chacun (onde de 400 ms au plus)
  const parRang = Math.ceil(liste.length / 3);
  liste.forEach(e => e.onde = Math.round(((e.numero - 1) % parRang) / (parRang - 1) * 400));
  photos[numero] = liste;
}

// étape s : 0 inscrits, 1 autorisés après BUT1, 2 présents BUT2, 3 autorisés après BUT2, 4 présents BUT3, 5 diplômés
function etapePhoto(numero, s, groupe) {
  photos[numero].forEach(e => {
    const parti = e.fin <= Math.min(s, 4);       // fin 5 = en BUT3 sans diplôme : il reste sur la photo
    const autreGroupe = groupe !== "ensemble" && e.groupe !== groupe;
    // la silhouette part d'abord, sa chaise apparaît 150 ms après ; les diplômes se lèvent en onde
    e.corps.style.transitionDelay = e.onde + "ms";
    e.chaise.style.transitionDelay = (parti ? e.onde + 150 : 0) + "ms";
    if (e.diplome) e.diplome.style.transitionDelay = (s === 5 ? e.onde + 100 : 0) + "ms";
    e.corps.classList.toggle("parti", parti);
    e.corps.classList.toggle("estompe", autreGroupe && !parti);
    e.chaise.classList.toggle("chaise-vue", parti);
    e.chaise.classList.toggle("chaise-cachee", !parti);
    e.chaise.classList.toggle("estompe", autreGroupe && parti);
    if (e.diplome) {
      e.diplome.classList.toggle("leve-cache", s < 5);
      e.diplome.classList.toggle("estompe", autreGroupe && s === 5);
    }
  });
}
