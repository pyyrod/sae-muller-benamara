// Ce qui relie tout : la barre du haut, le panneau des questions, les récits au défilement,
// les boutons des graphiques et les tableaux.

// ---------- la barre du haut : claire après le hero, étape en cours soulignée ----------
const barre = document.getElementById("barre");
const heroTexte = document.querySelector(".hero-texte");

const liensNav = document.querySelectorAll(".etapes-nav a");
const reperes = [...liensNav].map(a => document.querySelector(a.getAttribute("href")));
function etapeCourante() {
  barre.classList.toggle("claire", heroTexte.getBoundingClientRect().bottom < 64);
  let courante = -1;
  reperes.forEach((r, i) => { if (r.getBoundingClientRect().top < innerHeight * 0.5) courante = i; });
  liensNav.forEach((a, i) => i === courante ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current"));
}
addEventListener("scroll", () => { etapeCourante(); suivreToutes(); }, { passive: true });


// ---------- trouver un chiffre ----------
const gauche = document.getElementById("questions-gauche");
const droite = document.getElementById("questions-droite");
QUESTIONS.forEach((q, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<button type="button" class="question" aria-pressed="false" aria-controls="panneau">${q.q}</button>`;
  (i < 4 ? gauche : droite).appendChild(li);
});
const boutonsQuestion = document.querySelectorAll(".question");

function choisirQuestion(i) {
  const q = QUESTIONS[i];
  boutonsQuestion.forEach((b, j) => b.setAttribute("aria-pressed", i === j ? "true" : "false"));
  document.getElementById("panneau-question").textContent = q.q;
  document.getElementById("panneau-valeur").textContent = q.valeur;
  document.getElementById("panneau-texte").textContent = q.texte;
  document.getElementById("panneau-source").textContent = q.source;
  document.getElementById("panneau-lien").href = q.lien;
  const panneau = document.getElementById("panneau");
  panneau.classList.remove("change"); void panneau.offsetWidth; panneau.classList.add("change");
  document.querySelectorAll(".lien").forEach((l, j) => l.classList.toggle("actif", i === j));
}
boutonsQuestion.forEach((b, i) => b.addEventListener("click", () => choisirQuestion(i)));

// les fils entre chaque question et le panneau (de simples traits en CSS)
function tracerLiens() {
  const hub = document.getElementById("hub").getBoundingClientRect();
  const panneau = document.getElementById("panneau").getBoundingClientRect();
  const liens = document.getElementById("liens");
  liens.innerHTML = "";
  boutonsQuestion.forEach((b, i) => {
    const r = b.getBoundingClientRect();
    const aGauche = i < 4, rang = i % 4;
    const x1 = (aGauche ? r.right : r.left) - hub.left;
    const y1 = r.top + r.height / 2 - hub.top;
    const x2 = (aGauche ? panneau.left : panneau.right) - hub.left;
    const y2 = panneau.top - hub.top + panneau.height * (0.2 + rang * 0.2);
    const trait = document.createElement("span");
    trait.className = "lien" + (b.getAttribute("aria-pressed") === "true" ? " actif" : "");
    trait.style.left = x1 + "px";
    trait.style.top = y1 + "px";
    trait.style.width = Math.hypot(x2 - x1, y2 - y1) + "px";
    trait.style.transform = `rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`;
    liens.appendChild(trait);
  });
}


// ---------- les récits au défilement ----------
// une étape est "active" quand elle passe au milieu de l'écran (calculé à chaque défilement)
const suivis = [];
function suivreEtapes(etapes, quandActive) {
  suivis.push({ etapes: [...etapes], quandActive, active: null });
  suivreToutes();
}
function suivreToutes() {
  const milieu = innerHeight / 2;
  suivis.forEach(suivi => {
    const active = suivi.etapes.find(et => {
      const r = et.getBoundingClientRect();
      return r.top <= milieu && r.bottom > milieu;
    });
    if (!active || active === suivi.active) return;
    suivi.active = active;
    suivi.etapes.forEach(et => et.classList.toggle("active", et === active));
    suivi.quandActive(active);
  });
}

// les photos de classe : une étape par palier, avec le texte de la promo et du groupe choisis
const promo = { numero: 0, groupe: "ensemble", etape: 0 };
const MOTS_GROUPE = { ensemble: "étudiants", ab: "bacs généraux", bt: "bacs techno" };

function textesPromo() {
  const p = PROMOS[promo.numero], g = promo.groupe, n = p[g], s = p.sorties[g], qui = MOTS_GROUPE[g];
  const an = p.nom.slice(0, 4);
  const ilsSont = v => v > 1 ? `${v} ${qui} sont` : `${v} étudiant est`;
  return [
    [`<em>${n[0]} ${qui}</em> entrent en BUT1`,
      g === "ensemble" ? `Rentrée ${an} : ${p.ab[0]} bacs généraux et ${p.bt[0]} bacs techno.` : `Rentrée ${an}, sur ${p.ensemble[0]} inscrits en tout.`],
    [`Fin de BUT1 : <em>${n[1]} autorisés</em> à continuer`,
      `${n[0] - n[1]} ne sont pas autorisés à passer en BUT2 : ajournés, ou partis avant le jury. Leur chaise reste vide. Les autres passent, parfois avec un module à repasser (on dit AJAC).`],
    [`Rentrée en BUT2 : <em>${n[2]} présents</em>`,
      s.dontAutorises1 > 0 ? `${ilsSont(s.dontAutorises1)} partis alors qu'ils pouvaient continuer.` : "Tous ceux qui pouvaient continuer sont revenus."],
    [`Fin de BUT2 : <em>${n[3]} autorisés</em> à continuer`,
      n[2] - n[3] > 0 ? `${n[2] - n[3]} de plus s'arrête${n[2] - n[3] > 1 ? "nt" : ""} là.` : "Personne ne s'arrête à cette étape."],
    [`Rentrée en BUT3 : <em>${n[4]} présents</em>`,
      s.dontAutorises2 > 0 ? `${ilsSont(s.dontAutorises2)} partis alors qu'ils pouvaient continuer.` : "Tous ceux qui pouvaient continuer sont revenus."],
    [`<em>${n[5]} diplômés</em>, soit ${pc(n[5] / n[0] * 100)}`,
      `Ceux qui lèvent le bras ont leur diplôme en 3 ans. ${s.nonDiplomes > 0 ? `${s.nonDiplomes} en BUT3 ne l'ont pas eu cette année-là.` : "Tous ceux qui étaient en BUT3 l'ont eu."}`]
  ];
}
function ecrireEtapesPromo() {
  const textes = textesPromo();
  document.querySelectorAll("#etapes-promo .etape").forEach((et, s) => {
    et.querySelector("h3").innerHTML = textes[s][0];
    et.querySelector("p").textContent = textes[s][1];
  });
}
function majPhoto() {
  const p = PROMOS[promo.numero];
  etapePhoto(promo.numero, promo.etape, promo.groupe);
  document.getElementById("compteur-nombre").textContent = p[promo.groupe][promo.etape];
  const palier = PALIERS[promo.etape].charAt(0).toLowerCase() + PALIERS[promo.etape].slice(1);
  document.getElementById("compteur-texte").textContent = palier + (promo.groupe === "ensemble" ? "" : ", " + NOMS[promo.groupe]);
  // ce que montre la photo, pour un lecteur d'écran
  const n = p[promo.groupe], partis = n[0] - n[Math.min(promo.etape, 4)];
  document.getElementById("photo-cadre").setAttribute("aria-label",
    `Photo de classe de la promo ${p.nom}` + (promo.groupe === "ensemble" ? "" : `, ${NOMS[promo.groupe]} mis en avant`) +
    ` : ${n[promo.etape]} ${palier}. ` + (partis === 0 ? "Aucune chaise vide." : `${partis} chaise${partis > 1 ? "s" : ""} vide${partis > 1 ? "s" : ""} pour ceux qui ont quitté le parcours.`) +
    (promo.etape === 5 ? ` Les ${n[5]} diplômés lèvent leur diplôme.` : ""));
}

function preparerEtapesPromo() {
  const conteneur = document.getElementById("etapes-promo");
  conteneur.innerHTML = PALIERS.map((p, s) => `<article class="etape" data-etape="${s}"><h3></h3><p></p></article>`).join("");
  ecrireEtapesPromo();
  suivreEtapes(conteneur.querySelectorAll(".etape"), et => { promo.etape = +et.dataset.etape; majPhoto(); });

  document.querySelectorAll("#choix-promo button").forEach(b => b.addEventListener("click", () => {
    promo.numero = +b.dataset.promo;
    pousser("#choix-promo", b);
    document.querySelectorAll(".photo").forEach((ph, i) => ph.hidden = i !== promo.numero);
    const mot = document.getElementById("mot-promo");
    mot.classList.remove("visible");
    setTimeout(() => { mot.textContent = PROMOS[promo.numero].nom.slice(0, 4); mot.classList.add("visible"); }, 250);
    ecrireEtapesPromo(); majPhoto();
  }));
  document.querySelectorAll("#choix-groupe-photo button").forEach(b => b.addEventListener("click", () => {
    promo.groupe = b.dataset.groupe;
    pousser("#choix-groupe-photo", b);
    ecrireEtapesPromo(); majPhoto();
  }));
}

// un seul bouton enfoncé par groupe de boutons
function pousser(groupe, bouton) {
  document.querySelectorAll(groupe + " button").forEach(b => b.setAttribute("aria-pressed", b === bouton ? "true" : "false"));
}


// ---------- les boutons des graphiques ----------
function preparerGraphiques() {
  document.querySelectorAll("[data-mode]").forEach(b => b.addEventListener("click", () => {
    passage.mode = b.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    mettreAJourPassage();
    document.getElementById("mot-geant").classList.toggle("visible", passage.mode === "surPresents");
    document.getElementById("lecture-passage").innerHTML = lecturePassage();
  }));
  document.getElementById("lecture-passage").innerHTML = lecturePassage();

  document.querySelectorAll("#choix-groupe-traj button").forEach(b => b.addEventListener("click", () => {
    trajectoire.groupe = b.dataset.groupe;
    pousser("#choix-groupe-traj", b);
    dessinerTrajectoire();
    if (trajectoire.choix) choisirPalier(...trajectoire.choix);
    document.getElementById("t-trajectoire").innerHTML = tableauTrajectoire();
  }));

  document.getElementById("autres-specialites").addEventListener("click", e => {
    national.autres = !national.autres;
    e.currentTarget.setAttribute("aria-pressed", national.autres ? "true" : "false");
    dessinerNational();
    choisirJalon(national.jalon);
  });

  // les tableaux sous chaque graphique
  document.getElementById("t-passage").innerHTML = tableauPassage();
  document.getElementById("t-trajectoire").innerHTML = tableauTrajectoire();
  document.getElementById("t-national").innerHTML = tableauNational();
  document.querySelectorAll(".voir-tableau").forEach(b => b.addEventListener("click", () => {
    const tableau = document.getElementById(b.getAttribute("aria-controls"));
    tableau.hidden = !tableau.hidden;
    b.setAttribute("aria-expanded", tableau.hidden ? "false" : "true");
    b.textContent = tableau.hidden ? "Voir le tableau" : "Cacher le tableau";
  }));

  dessinerPassage();
  dessinerTrajectoire();
  choisirPalier(0, 1);
  dessinerNational();
  choisirJalon(0);
}

// on redessine les graphiques quand la fenêtre change de largeur
let largeurAvant = innerWidth;
addEventListener("resize", () => {
  clearTimeout(window.attente);
  window.attente = setTimeout(() => {
    tracerLiens();
    if (innerWidth === largeurAvant) return;
    largeurAvant = innerWidth;
    dessinerPassage(); dessinerTrajectoire(); dessinerNational();
    if (trajectoire.choix) choisirPalier(...trajectoire.choix);
    choisirJalon(national.jalon);
  }, 200);
});


// ---------- au chargement ----------
(async function () {
  preparerGraphiques();
  choisirQuestion(0);

  const [hero, sceneSvg, ...photosSvg] = await Promise.all([
    chargerSvg(document.querySelector("#disque-hero .disque-svg")),
    chargerSvg(document.getElementById("disque-scene")),
    ...[0, 1, 2].map(i => chargerSvg(document.getElementById("photo-" + i)))
  ]);
  preparerDisqueHero(hero);
  pret(document.querySelector("#disque-hero .disque-svg"));
  preparerDisqueScene(sceneSvg);
  photosSvg.forEach((svg, i) => preparerPhoto(svg, i));
  // les photos cachées ont été mesurées : on peut les remettre comme il faut
  majPhoto();
  document.querySelectorAll(".photo").forEach(pret);
  document.getElementById("mot-promo").classList.add("visible");

  suivreEtapes(document.querySelectorAll("#entree .etape"), et => etapeDisque(et.dataset.etape));
  preparerEtapesPromo();

  await document.fonts.ready;
  tracerLiens();
  etapeCourante();
})();

/* lecteur vidéo maison */
(function () {
  var racine = document.getElementById('lecteur');
  if (!racine) return;
  var v = racine.querySelector('video');
  var bLecture = racine.querySelector('.l-lecture');
  var bGrand = racine.querySelector('.l-grand');
  var bSon = racine.querySelector('.l-son');
  var bPlein = racine.querySelector('.l-plein');
  var progres = racine.querySelector('.l-progres');
  var temps = racine.querySelector('.l-temps');
  var minuteur;

  function format(t) {
    t = Math.max(0, Math.floor(t || 0));
    return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2);
  }
  function duree() { return v.duration || 48; }
  function maj() {
    temps.textContent = format(v.currentTime) + ' / ' + format(duree());
    if (!progres.dataset.glisse) progres.value = Math.round(v.currentTime / duree() * 1000);
    progres.style.setProperty('--p', (v.currentTime / duree() * 100) + '%');
  }
  function lit() { return !v.paused && !v.ended; }
  function etatLecture() {
    var l = lit();
    bLecture.setAttribute('aria-label', l ? 'Pause' : 'Lecture');
    bGrand.setAttribute('aria-label', l ? 'Pause' : 'Lancer la vidéo');
    racine.classList.toggle('lit', l);
    reveiller();
  }
  function basculer() { if (lit()) v.pause(); else v.play(); }
  function aller(t) { v.currentTime = Math.min(Math.max(t, 0), duree()); maj(); }

  /* la barre se cache pendant la lecture quand la souris ne bouge plus */
  function reveiller() {
    racine.classList.remove('calme');
    clearTimeout(minuteur);
    if (lit()) minuteur = setTimeout(function () {
      if (!racine.querySelector('.l-barre:hover') && !racine.querySelector('.l-barre :focus-visible')) racine.classList.add('calme');
    }, 2500);
  }
  ['mousemove', 'touchstart', 'keydown'].forEach(function (e) { racine.addEventListener(e, reveiller, { passive: true }); });
  racine.addEventListener('mouseleave', function () { if (lit()) racine.classList.add('calme'); });

  bLecture.addEventListener('click', basculer);
  bGrand.addEventListener('click', basculer);
  v.addEventListener('click', basculer);
  v.addEventListener('dblclick', function () { basculerPlein(); });
  v.addEventListener('play', etatLecture);
  v.addEventListener('pause', etatLecture);
  v.addEventListener('ended', etatLecture);
  v.addEventListener('timeupdate', maj);
  v.addEventListener('loadedmetadata', maj);

  progres.addEventListener('input', function () {
    progres.dataset.glisse = '1';
    aller(progres.value / 1000 * duree());
  });
  progres.addEventListener('change', function () { delete progres.dataset.glisse; progres.blur(); });

  function basculerSon() {
    v.muted = !v.muted;
    racine.classList.toggle('muet', v.muted);
    bSon.setAttribute('aria-pressed', v.muted ? 'true' : 'false');
    bSon.setAttribute('aria-label', v.muted ? 'Remettre le son' : 'Couper le son');
  }
  bSon.addEventListener('click', function () { basculerSon(); bSon.blur(); });

  function pleinActif() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function basculerPlein() {
    if (pleinActif()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (racine.requestFullscreen || racine.webkitRequestFullscreen).call(racine);
  }
  bPlein.addEventListener('click', basculerPlein);
  function majPlein() {
    var a = !!pleinActif();
    racine.classList.toggle('plein', a);
    bPlein.setAttribute('aria-label', a ? 'Quitter le plein écran' : 'Plein écran');
    bPlein.blur(); reveiller();
  }
  document.addEventListener('fullscreenchange', majPlein);
  document.addEventListener('webkitfullscreenchange', majPlein);

  racine.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.key === ' ' && t.tagName !== 'BUTTON') { e.preventDefault(); basculer(); }
    else if (e.key === 'k') basculer();
    else if (e.key === 'f') basculerPlein();
    else if (e.key === 'm') basculerSon();
    else if (e.key === 'ArrowRight' && t !== progres) aller(v.currentTime + 5);
    else if (e.key === 'ArrowLeft' && t !== progres) aller(v.currentTime - 5);
  });
  maj(); etatLecture();
})();
