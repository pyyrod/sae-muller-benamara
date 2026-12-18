// couleurs
const VERT = "#2F5D50";
const OCRE = "#C9822B"; // les départs
const GRIS = "#B5AFA5";

// réglages pour tous les graphiques
Chart.register(ChartDataLabels);                   // écrit les chiffres dans les barres
Chart.defaults.plugins.datalabels.color = "white";
Chart.defaults.plugins.legend.position = "bottom";
Chart.defaults.scale.grid.display = false;         // pas de quadrillage
Chart.defaults.maintainAspectRatio = false;

// graphique 1 : ce que deviennent les 3 promos
new Chart(document.getElementById("promos"), {
  type: "bar",
  data: {
    labels: ["Promo 2021-2023", "Promo 2022-2024", "Promo 2023-2025"],
    datasets: [
      { label: "Diplômés", data: [38, 40, 37], backgroundColor: VERT },
      { label: "Partis après le BUT1", data: [15, 8, 11], backgroundColor: OCRE },
      { label: "Autres (partis plus tard ou pas diplômés)", data: [4, 4, 4], backgroundColor: GRIS }
    ]
  },
  options: {
    indexAxis: "y", // barres couchées
    scales: { x: { stacked: true }, y: { stacked: true } }
  }
});


// graphique 2 : le passage en BUT2 de 2021 à 2025
// null = personne (rien ne s'affiche)
const chiffres = {
  tous: { admis: [44, 44, 44, 45, 48], ajournes: [13, null, null, null, 1], partis: [null, 8, 8, 8, 8] },
  ab:   { admis: [25, 26, 22, 25, 26], ajournes: [6, null, null, null, 1],  partis: [null, 2, 3, 1, 3] },
  bt:   { admis: [19, 18, 22, 20, 22], ajournes: [7, null, null, null, null], partis: [null, 6, 5, 7, 5] }
};

const passage = new Chart(document.getElementById("passage"), {
  type: "bar",
  data: {
    labels: ["2021", "2022", "2023", "2024", "2025"],
    datasets: [
      { label: "Passés en BUT2", data: chiffres.tous.admis, backgroundColor: VERT },
      { label: "Ajournés", data: chiffres.tous.ajournes, backgroundColor: GRIS },
      { label: "Partis pendant l'année", data: chiffres.tous.partis, backgroundColor: OCRE }
    ]
  },
  options: {
    scales: { x: { stacked: true }, y: { stacked: true } }
  }
});

// quand on clique sur un bouton
function montrer(groupe, bouton) {
  passage.data.datasets[0].data = chiffres[groupe].admis;
  passage.data.datasets[1].data = chiffres[groupe].ajournes;
  passage.data.datasets[2].data = chiffres[groupe].partis;
  passage.update();

  document.querySelector(".boutons .actif").classList.remove("actif");
  bouton.classList.add("actif");
}


// graphique 3 : écart entre Nancy et le national (en points)
new Chart(document.getElementById("ecart"), {
  type: "bar",
  data: {
    labels: ["Passage en 2e année", "Passage en 3e année", "Diplôme en 3 ans", "Diplôme en 3 ou 4 ans"],
    datasets: [{ data: [-5, 3, 2, 2], backgroundColor: [OCRE, VERT, VERT, VERT] }]
  },
  options: {
    indexAxis: "y",
    plugins: { legend: { display: false } },
    scales: {
      x: {
        title: { display: true, text: "points d'écart avec le national" },
        // une seule ligne visible : celle du zéro
        grid: {
          display: true,
          color: function (ligne) {
            if (ligne.tick.value === 0) return "#1A1A1A";
            return "transparent";
          }
        }
      }
    }
  }
});


// les onglets : affiche le panneau choisi et cache les autres
function ouvrir(nom, onglet) {
  document.querySelectorAll(".panneau").forEach(function (panneau) {
    panneau.hidden = true;
  });
  document.getElementById(nom).hidden = false;

  document.querySelectorAll(".onglets button").forEach(function (bouton) {
    bouton.setAttribute("aria-selected", "false");
  });
  onglet.setAttribute("aria-selected", "true");
}
