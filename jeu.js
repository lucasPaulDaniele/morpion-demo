"use strict";
// Morpion : logique de jeu puis interface. Aucune dépendance.

const etat = {
  plateau: Array(9).fill(""),
  joueurCourant: "X",
  terminee: false,
  resultat: "",
  coups: 0,
  scores: { X: 0, O: 0 },
};

// Les huit alignements gagnants (indices des cases).
const LIGNES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // lignes
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colonnes
  [0, 4, 8],                       // diagonale
];

function gagnant(plateau) {
  for (const [a, b, c] of LIGNES) {
    if (plateau[a] && plateau[a] === plateau[b] && plateau[a] === plateau[c]) {
      return plateau[a];
    }
  }
  return "";
}

function autreJoueur(joueur) {
  return joueur === "X" ? "O" : "X";
}

function jouer(indice) {
  if (etat.terminee) return;
  etat.plateau[indice] = etat.joueurCourant;
  etat.coups++;
  const vainqueur = gagnant(etat.plateau);
  etat.joueurCourant = autreJoueur(etat.joueurCourant);
  if (vainqueur) {
    etat.terminee = true;
    etat.resultat = `${vainqueur} a gagné !`;
    etat.scores[etat.joueurCourant]++;
    return;
  }
  // Grille pleine sans gagnant : match nul.
  if (etat.coups === 10) {
    etat.terminee = true;
    etat.resultat = "Match nul";
    return;
  }
}

function rejouer() {
  etat.plateau = Array(9).fill("");
  etat.joueurCourant = "X";
  etat.coups = 0;
  etat.resultat = "";
}

function message() {
  return etat.terminee ? etat.resultat : `Au tour de ${etat.joueurCourant}`;
}

function afficher() {
  document.querySelectorAll(".case").forEach((bouton, indice) => {
    bouton.textContent = etat.plateau[indice];
  });
  document.getElementById("message").textContent = message();
  document.getElementById("scores").textContent =
    `X : ${etat.scores.X} victoire(s) — O : ${etat.scores.O} victoire(s)`;
}

function demarrer() {
  const plateau = document.getElementById("plateau");
  for (let indice = 0; indice < 9; indice++) {
    const bouton = document.createElement("button");
    bouton.className = "case";
    bouton.setAttribute("aria-label", `Case ${indice + 1}`);
    bouton.addEventListener("click", () => {
      jouer(indice);
      afficher();
    });
    plateau.appendChild(bouton);
  }
  document.getElementById("rejouer").addEventListener("click", () => {
    rejouer();
    afficher();
  });
  afficher();
}

if (typeof document !== "undefined") demarrer();
if (typeof module !== "undefined") module.exports = { etat, jouer, autreJoueur, gagnant, rejouer };
