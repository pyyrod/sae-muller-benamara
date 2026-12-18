// Les trois graphiques de la Partie 1, faits avec D3.js.
// Chaque point se survole, se sélectionne au clavier (Tab) et donne le chiffre exact.

const COBALT = "#083AA8", ANTHRACITE = "#141414", SABLE = "#EDE0CC";

// 80.6 -> "80,6 %"
const pc = v => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + "\u202f%";
const signe = v => (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v);

// ---------- l'infobulle commune ----------
const infobulle = document.getElementById("infobulle");
function montrerBulle(html, ev) {
  infobulle.innerHTML = html;
  infobulle.hidden = false;
  let x, y;
  if (ev.type === "focus") {             // au clavier : on se place au-dessus du point
    const r = ev.target.getBoundingClientRect();
    x = r.left + r.width / 2 + scrollX; y = r.top + scrollY;
  } else { x = ev.pageX; y = ev.pageY; }
  const largeur = infobulle.offsetWidth;
  x = Math.min(Math.max(x - largeur / 2, 8 + scrollX), scrollX + innerWidth - largeur - 8);
  infobulle.style.left = x + "px";
  infobulle.style.top = (y - infobulle.offsetHeight - 16) + "px";
}
function cacherBulle() { infobulle.hidden = true; }

// les étiquettes au bout des courbes ne doivent pas se chevaucher
function ecarter(etiquettes, ecart) {
  etiquettes.sort((a, b) => a.y - b.y);
  for (let i = 1; i < etiquettes.length; i++) {
    if (etiquettes[i].y - etiquettes[i - 1].y < ecart) etiquettes[i].y = etiquettes[i - 1].y + ecart;
  }
  return etiquettes;
}

// les axes et la grille, pareils pour les trois graphiques
function axes(svg, x, y, L, H, m, formatY, formatX = d => d, titreY = "") {
  svg.append("text").attr("class", "titre-axe").attr("x", 0).attr("y", 14).text(titreY);
  svg.append("g").attr("class", "grille").attr("transform", `translate(${m.gauche},0)`)
    .call(d3.axisLeft(y).ticks(4).tickSize(-(L - m.gauche - m.droite)).tickFormat(""));
  svg.append("g").attr("class", "axe").attr("transform", `translate(${m.gauche},0)`)
    .call(d3.axisLeft(y).ticks(4).tickSize(0).tickPadding(10).tickFormat(formatY))
    .call(g => g.select(".domain").remove());
  svg.append("g").attr("class", "axe").attr("transform", `translate(0,${H - m.bas})`)
    .call(d3.axisBottom(x).tickSize(0).tickPadding(16).tickFormat(formatX))
    .call(g => g.select(".domain").remove());
}

// au clavier : Tab entre dans le graphique une seule fois, puis
// gauche / droite = point d'avant / d'après sur la même courbe, haut / bas = autre courbe
function clavierPoints(bloc) {
  const series = [...new Set([...bloc.querySelectorAll("circle.point")].map(c => c.parentNode))]
    .map(g => [...g.querySelectorAll("circle.point")]);
  const tous = series.flat();
  const choisi = tous.find(c => c.classList.contains("choisi")) || tous[0];
  tous.forEach(c => c.setAttribute("tabindex", c === choisi ? 0 : -1));
  series.forEach((points, k) => points.forEach((c, i) => c.addEventListener("keydown", ev => {
    let cible = null;
    if (ev.key === "ArrowRight") cible = points[i + 1];
    if (ev.key === "ArrowLeft") cible = points[i - 1];
    if (ev.key === "ArrowDown") cible = (series[k + 1] || [])[i];
    if (ev.key === "ArrowUp") cible = (series[k - 1] || [])[i];
    if (ev.key === "Home") cible = points[0];
    if (ev.key === "End") cible = points[points.length - 1];
    if (!cible) return;
    ev.preventDefault();
    tous.forEach(t => t.setAttribute("tabindex", t === cible ? 0 : -1));
    cible.focus();
  })));
}

function nouveauSvg(bloc, titre) {
  bloc.innerHTML = "";
  const L = bloc.clientWidth, H = bloc.clientHeight;
  const svg = d3.select(bloc).append("svg")
    .attr("viewBox", `0 0 ${L} ${H}`)
    .attr("role", "group")
    .attr("aria-label", titre + " Au clavier : flèches gauche et droite pour changer de point, haut et bas pour changer de courbe.");
  return { svg, L, H };
}


// =====================================================================
// GRAPHIQUE 1 : le passage en BUT2, sur les inscrits ou sur les présents
// =====================================================================
const NOMS = { ab: "Groupe AB", bt: "Groupe BT", ensemble: "Ensemble" };
const STYLE_PASSAGE = {
  ensemble: { couleur: COBALT, epaisseur: 2, tirets: "5 5", opacite: 0.6 },
  ab: { couleur: ANTHRACITE, epaisseur: 2.5, tirets: null, opacite: 1 },
  bt: { couleur: COBALT, epaisseur: 4, tirets: null, opacite: 1 }
};
const passage = { mode: "surInscrits" };

function dessinerPassage() {
  const bloc = document.getElementById("g-passage");
  const { svg, L, H } = nouveauSvg(bloc, "Taux de passage en BUT2 de 2021 à 2025 pour les groupes AB, BT et l'ensemble. Le tableau sous le graphique donne toutes les valeurs.");
  const m = { haut: 44, droite: L < 560 ? 92 : 140, bas: 44, gauche: 52 };
  const x = d3.scalePoint().domain(PASSAGE.annees).range([m.gauche, L - m.droite]).padding(0.25);
  const y = d3.scaleLinear().domain([60, 100]).range([H - m.bas, m.haut]);
  axes(svg, x, y, L, H, m, d => d + " %", d => d, "Taux de passage en BUT2, par rentrée");
  const ligne = d3.line().x((d, i) => x(PASSAGE.annees[i])).y(d => y(d));
  Object.assign(passage, { svg, x, y, ligne });

  ["ensemble", "ab", "bt"].forEach(g => {
    const s = STYLE_PASSAGE[g];
    const serie = svg.append("g").attr("class", "serie-" + g);
    serie.append("path").attr("class", "courbe").attr("stroke-opacity", s.opacite)
      .attr("stroke", s.couleur).attr("stroke-width", s.epaisseur).attr("stroke-dasharray", s.tirets);
    serie.selectAll("circle").data(PASSAGE.annees).join("circle")
      .attr("class", "point").attr("r", g === "bt" ? 7 : 5.5)
      .attr("fill", SABLE).attr("stroke", s.couleur).attr("stroke-width", 2.5)
      .attr("tabindex", 0).attr("role", "img")
      .on("mouseenter focus", (ev, an) => montrerBulle(bullePassage(g, PASSAGE.annees.indexOf(an)), ev))
      .on("mouseleave blur", cacherBulle);
    serie.append("text").attr("class", "nom-courbe").attr("fill", s.couleur);
  });
  mettreAJourPassage(false);
  clavierPoints(document.getElementById("g-passage"));
}

function phrasePassage(g, i) {
  const d = PASSAGE[g], presents = d.inscrits[i] - d.partis[i];
  const base = passage.mode === "surInscrits" ? `${d.inscrits[i]} inscrits` : `${presents} présents au jury`;
  return { valeur: d[passage.mode][i], base, d, presents };
}
function bullePassage(g, i) {
  const { valeur, base, d } = phrasePassage(g, i);
  return `<b>${pc(valeur)}</b>${NOMS[g]}, rentrée ${PASSAGE.annees[i]}<br>${d.admis[i]} admis en BUT2 sur ${base}<br>` +
    `${d.partis[i]} parti${d.partis[i] > 1 ? "s" : ""} avant le jury, ${d.ajournes[i]} ajourné${d.ajournes[i] > 1 ? "s" : ""}`;
}

function mettreAJourPassage(anime = true) {
  const { svg, x, y, ligne, mode } = passage;
  const t = svg.transition().duration(anime ? 1000 : 0).ease(d3.easeCubicInOut);
  const etiquettes = [];
  ["ensemble", "ab", "bt"].forEach(g => {
    const valeurs = PASSAGE[g][mode];
    const serie = svg.select(".serie-" + g);
    serie.select("path").transition(t).attr("d", ligne(valeurs));
    serie.selectAll("circle")
      .attr("aria-label", (an, i) => {
        const { valeur, base, d } = phrasePassage(g, i);
        return `${NOMS[g]}, rentrée ${an} : ${pc(valeur)}, ${d.admis[i]} admis sur ${base}`;
      })
      .transition(t).attr("cx", an => x(an)).attr("cy", (an, i) => y(valeurs[i]));
    etiquettes.push({ g, y: y(valeurs[4]), texte: `${g === "ensemble" ? "Ensemble" : g.toUpperCase()} ${pc(valeurs[4])}` });
  });
  ecarter(etiquettes, 20).forEach(e =>
    svg.select(`.serie-${e.g} text`).transition(t).attr("x", x(2025) + 16).attr("y", e.y + 5).text(e.texte));
}

function lecturePassage() {
  if (passage.mode === "surInscrits") {
    return "Sur les inscrits, les BT passent entre <b>73 %</b> et <b>82 %</b> selon les années, les AB entre <b>81 %</b> et <b>96 %</b>.";
  }
  return "Sur les présents, les BT sont à <b>100 %</b> de 2022 à 2025 : aucun BT présent au jury n'a été ajourné. Ceux qui décrochent partent avant, et ne comptent plus.";
}

function tableauPassage() {
  let lignes = "";
  PASSAGE.annees.forEach((an, i) => {
    lignes += `<tr><th scope="row">${an}</th>` + ["ab", "bt", "ensemble"].map(g =>
      `<td>${PASSAGE[g].inscrits[i]}</td><td>${PASSAGE[g].partis[i]}</td><td>${pc(PASSAGE[g].surInscrits[i])}</td><td>${pc(PASSAGE[g].surPresents[i])}</td>`).join("") + "</tr>";
  });
  const tete = ["AB", "BT", "Ensemble"].map(n => `<th scope="col">${n} inscrits</th><th scope="col">${n} partis</th><th scope="col">${n} sur inscrits</th><th scope="col">${n} sur présents</th>`).join("");
  return `<table><caption>Passage en BUT2 par rentrée</caption><thead><tr><th scope="col">Rentrée</th>${tete}</tr></thead><tbody>${lignes}</tbody></table>`;
}


// =====================================================================
// GRAPHIQUE 2 : les 3 promos, du BUT1 au diplôme
// =====================================================================
const STYLE_PROMO = [
  { couleur: ANTHRACITE, tirets: null },
  { couleur: COBALT, tirets: null },
  { couleur: COBALT, tirets: "7 5" }
];
const trajectoire = { groupe: "ensemble", choix: null };

function dessinerTrajectoire() {
  const bloc = document.getElementById("g-trajectoire");
  const groupe = trajectoire.groupe;
  const { svg, L, H } = nouveauSvg(bloc, `Part des inscrits encore dans le parcours à chaque palier, pour les trois promos (${NOMS[groupe]}). Chaque point ouvre le détail des départs.`);
  const m = { haut: 44, droite: L < 560 ? 112 : 150, bas: 44, gauche: 52 };
  const x = d3.scalePoint().domain(PALIERS_COURTS).range([m.gauche, L - m.droite]).padding(0.15);
  const y = d3.scaleLinear().domain([50, 100]).range([H - m.bas, m.haut]);
  // sur téléphone, des libellés plus courts sous l'axe
  const COURTS = ["BUT1", "fin 1", "BUT2", "fin 2", "BUT3", "dipl."];
  axes(svg, x, y, L, H, m, d => d + " %", d => L < 560 ? COURTS[PALIERS_COURTS.indexOf(d)] : d, "Part des inscrits encore dans le parcours");
  const pct = (p, i) => p[groupe][i] / p[groupe][0] * 100;
  const ligne = d3.line().x((d, i) => x(PALIERS_COURTS[i])).y(d => y(d));

  const etiquettes = [];
  PROMOS.forEach((p, k) => {
    const valeurs = p[groupe].map((n, i) => pct(p, i));
    const serie = svg.append("g");
    serie.append("path").attr("class", "courbe").attr("d", ligne(valeurs))
      .attr("stroke", STYLE_PROMO[k].couleur).attr("stroke-width", 3).attr("stroke-dasharray", STYLE_PROMO[k].tirets);
    // chaque point garde son numéro de palier (deux paliers peuvent avoir la même valeur)
    serie.selectAll("circle").data(valeurs.map((v, i) => ({ v, i }))).join("circle")
      .attr("class", d => "point" + (trajectoire.choix && trajectoire.choix[0] === k && trajectoire.choix[1] === d.i ? " choisi" : ""))
      .attr("data-k", k).attr("data-i", d => d.i)
      .attr("cx", d => x(PALIERS_COURTS[d.i])).attr("cy", d => y(d.v)).attr("r", 6)
      .attr("fill", SABLE).attr("stroke", STYLE_PROMO[k].couleur).attr("stroke-width", 2.5)
      .attr("tabindex", 0).attr("role", "button")
      .attr("aria-label", d => `Promo ${p.nom}, ${PALIERS[d.i]} : ${p[groupe][d.i]} étudiants, ${pc(d.v)} des inscrits. Afficher le détail.`)
      .on("mouseenter focus", (ev, d) => montrerBulle(`<b>${pc(d.v)}</b>Promo ${p.nom}<br>${PALIERS[d.i]} : ${p[groupe][d.i]} étudiants`, ev))
      .on("mouseleave blur", cacherBulle)
      .on("click", (ev, d) => choisirPalier(k, d.i))
      .on("keydown", (ev, d) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); choisirPalier(k, d.i); } });
    etiquettes.push({ y: y(valeurs[5]), texte: `${p.nom} ${pc(valeurs[5])}`, couleur: STYLE_PROMO[k].couleur });
  });
  ecarter(etiquettes, 20).forEach(e =>
    svg.append("text").attr("class", "nom-courbe").attr("fill", e.couleur)
      .attr("x", x(PALIERS_COURTS[5]) + 16).attr("y", e.y + 5).text(e.texte));
  clavierPoints(document.getElementById("g-trajectoire"));
}

function choisirPalier(k, i) {
  trajectoire.choix = [k, i];
  const p = PROMOS[k], g = trajectoire.groupe, n = p[g], s = p.sorties[g];
  const pluriel = (v, mot) => `${v} ${mot}${v > 1 ? "s" : ""}`;
  const details = [
    `${n[0]} inscrits en BUT1 à la rentrée ${p.nom.slice(0, 4)}` + (g === "ensemble" ? ` : ${p.ab[0]} AB et ${p.bt[0]} BT.` : "."),
    `${pluriel(n[0] - n[1], "étudiant")} non autorisé${n[0] - n[1] > 1 ? "s" : ""} à continuer après le BUT1.`,
    `${pluriel(s.dontAutorises1, "étudiant")} parti${s.dontAutorises1 > 1 ? "s" : ""} alors qu'il${s.dontAutorises1 > 1 ? "s pouvaient" : " pouvait"} continuer. En tout, ${s.apresBut1} sorti${s.apresBut1 > 1 ? "s" : ""} après le BUT1.`,
    `${pluriel(n[2] - n[3], "étudiant")} non autorisé${n[2] - n[3] > 1 ? "s" : ""} à continuer après le BUT2.`,
    `${pluriel(s.dontAutorises2, "étudiant")} parti${s.dontAutorises2 > 1 ? "s" : ""} alors qu'il${s.dontAutorises2 > 1 ? "s pouvaient" : " pouvait"} continuer. En tout, ${s.apresBut2} sorti${s.apresBut2 > 1 ? "s" : ""} après le BUT2.`,
    `${pluriel(s.nonDiplomes, "étudiant")} en BUT3 sans le diplôme cette année-là.`
  ];
  document.getElementById("fiche-trajectoire").innerHTML =
    `<h3>Promo ${p.nom}</h3><p>${PALIERS[i]}${g !== "ensemble" ? ", " + NOMS[g] : ""}</p>` +
    `<p class="grand">${n[i]}</p><p>soit ${pc(n[i] / n[0] * 100)} des inscrits.</p><p>${details[i]}</p>` +
    `<p class="source">PDF MMI, page ${p.page}</p>`;
  // on marque le point choisi sans redessiner (le focus clavier reste en place)
  document.querySelectorAll("#g-trajectoire .point").forEach(c =>
    c.classList.toggle("choisi", +c.dataset.k === k && +c.dataset.i === i));
}

function tableauTrajectoire() {
  const g = trajectoire.groupe;
  let lignes = "";
  PALIERS.forEach((nom, i) => {
    lignes += `<tr><th scope="row">${nom}</th>` + PROMOS.map(p => `<td>${p[g][i]}</td><td>${pc(p[g][i] / p[g][0] * 100)}</td>`).join("") + "</tr>";
  });
  const tete = PROMOS.map(p => `<th scope="col">${p.nom}</th><th scope="col">% des inscrits</th>`).join("");
  return `<table><caption>Suivi des trois promos, ${NOMS[g]}</caption><thead><tr><th scope="col">Palier</th>${tete}</tr></thead><tbody>${lignes}</tbody></table>`;
}


// =====================================================================
// GRAPHIQUE 3 : MMI Nancy-Charlemagne contre le national (néo-bacheliers 2021)
// =====================================================================
const JALONS_COURTS = ["2e année", "3e année", "Diplôme en 3 ans", "En 3 ou 4 ans"];
const national = { autres: false, jalon: 0 };

function dessinerNational() {
  const bloc = document.getElementById("g-national");
  const { svg, L, H } = nouveauSvg(bloc, "MMI à Nancy-Charlemagne comparé au national sur quatre jalons, néo-bacheliers 2021. Chaque point ouvre le détail.");
  const m = { haut: 44, droite: L < 560 ? 92 : 190, bas: 44, gauche: 52 };
  const x = d3.scalePoint().domain(JALONS_COURTS).range([m.gauche, L - m.droite]).padding(0.15);
  const y = d3.scaleLinear().domain([45, 85]).range([H - m.bas, m.haut]);
  const COURTS = ["2e an.", "3e an.", "3 ans", "3-4 ans"];
  axes(svg, x, y, L, H, m, d => d + " %", d => L < 560 ? COURTS[JALONS_COURTS.indexOf(d)] : d, "Part des néo-bacheliers 2021");
  const petit = L < 560;
  const ligne = d3.line().x((d, i) => x(JALONS_COURTS[i])).y(d => y(d));
  const mmi = SPECIALITES[0];
  const etiquettes = [];

  // les autres spécialités de l'IUT, en fin et pâle
  if (national.autres) {
    SPECIALITES.slice(1).forEach(s => {
      svg.append("path").attr("class", "courbe").attr("d", ligne(s.iut))
        .attr("stroke", COBALT).attr("stroke-width", 1.5).attr("stroke-opacity", 0.6);
      etiquettes.push({ y: y(s.iut[3]), texte: `${s.code} ${s.iut[3]} %`, couleur: COBALT, opacite: 1 });
    });
  }

  const series = [
    { nom: "France", valeurs: mmi.national, couleur: ANTHRACITE, epaisseur: 2.5, tirets: "6 5" },
    { nom: "Nancy", valeurs: mmi.iut, couleur: COBALT, epaisseur: 4, tirets: null }
  ];
  series.forEach(s => {
    svg.append("path").attr("class", "courbe").attr("d", ligne(s.valeurs))
      .attr("stroke", s.couleur).attr("stroke-width", s.epaisseur).attr("stroke-dasharray", s.tirets);
    etiquettes.push({ y: y(s.valeurs[3]), texte: `${petit ? "" : "MMI "}${s.nom} ${s.valeurs[3]} %`, couleur: s.couleur, opacite: 1, gras: true });
  });
  series.forEach(s => {
    svg.append("g").selectAll("circle").data(s.valeurs.map((v, j) => ({ v, j }))).join("circle")
      .attr("class", d => "point" + (d.j === national.jalon ? " choisi" : ""))
      .attr("data-j", d => d.j)
      .attr("cx", d => x(JALONS_COURTS[d.j])).attr("cy", d => y(d.v)).attr("r", s.nom === "Nancy" ? 7 : 5.5)
      .attr("fill", SABLE).attr("stroke", s.couleur).attr("stroke-width", 2.5)
      .attr("tabindex", 0).attr("role", "button")
      .attr("aria-label", d => `${JALONS[d.j]}, MMI ${s.nom === "Nancy" ? "Nancy-Charlemagne" : "en France"} : ${d.v} %. Afficher le détail.`)
      .on("mouseenter focus", (ev, d) => montrerBulle(`<b>${d.v} %</b>MMI ${s.nom === "Nancy" ? "Nancy-Charlemagne" : "en France"}<br>${JALONS[d.j]}`, ev))
      .on("mouseleave blur", cacherBulle)
      .on("click", (ev, d) => choisirJalon(d.j))
      .on("keydown", (ev, d) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); choisirJalon(d.j); } });
  });

  ecarter(etiquettes, 19).forEach(e =>
    svg.append("text").attr("class", "nom-courbe").attr("fill", e.couleur).attr("opacity", e.opacite)
      .attr("font-weight", e.gras ? 600 : 500)
      .attr("x", x(JALONS_COURTS[3]) + 16).attr("y", e.y + 5).text(e.texte));
  clavierPoints(document.getElementById("g-national"));
}

function choisirJalon(j) {
  national.jalon = j;
  const mmi = SPECIALITES[0], e = mmi.ecart[j];
  let autres = "";
  if (national.autres) {
    autres = "<p>Les autres spécialités de l'IUT au même jalon : " +
      SPECIALITES.slice(1).map(s => `${s.code} ${signe(s.ecart[j])}`).join(", ") + " points par rapport à leur national.</p>";
  }
  document.getElementById("fiche-national").innerHTML =
    `<h3>${JALONS[j]}</h3><p class="grand">${mmi.iut[j]} %</p>` +
    `<p>en MMI à Nancy-Charlemagne, contre <b>${mmi.national[j]} %</b> en France.</p>` +
    `<p>Écart : ${signe(e)} point${Math.abs(e) > 1 ? "s" : ""}, ${e < 0 ? "en dessous" : "au-dessus"} du national.` +
    (Math.abs(mmi.iut[j] - mmi.national[j]) !== Math.abs(e) ? " Le ministère le calcule sur les taux exacts, avant arrondi." : "") + `</p>${autres}` +
    `<p>${mmi.effectifIut} néo-bacheliers à Nancy, ${mmi.effectifNational.toLocaleString("fr-FR")} en France.</p>`;
  document.querySelectorAll("#g-national .point").forEach(c => c.classList.toggle("choisi", +c.dataset.j === j));
}

function tableauNational() {
  let lignes = "";
  SPECIALITES.forEach(s => {
    lignes += `<tr><th scope="row">${s.nom}</th><td>${s.effectifIut}</td>` +
      JALONS.map((n, j) => `<td>${s.iut[j]} %</td><td>${s.national[j]} %</td><td>${signe(s.ecart[j])}</td>`).join("") + "</tr>";
  });
  const tete = JALONS_COURTS.map(n => `<th scope="col">${n} IUT</th><th scope="col">${n} national</th><th scope="col">Écart (pts)</th>`).join("");
  return `<table><caption>Néo-bacheliers 2021 : IUT Nancy-Charlemagne et national</caption><thead><tr><th scope="col">Spécialité</th><th scope="col">Effectif IUT</th>${tete}</tr></thead><tbody>${lignes}</tbody></table>`;
}
