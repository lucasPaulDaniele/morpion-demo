"use strict";
// Morpion : logique de jeu puis interface. Aucune dépendance.

const etat = {
  plateau: Array(9).fill(""),
  joueurCourant: "X",
};

function autreJoueur(joueur) {
  return joueur === "X" ? "O" : "X";
}

function jouer(indice) {
  etat.plateau[indice] = etat.joueurCourant;
  etat.joueurCourant = autreJoueur(etat.joueurCourant);
}

function message() {
  return `Au tour de ${etat.joueurCourant}`;
}

function afficher() {
  document.querySelectorAll(".case").forEach((bouton, indice) => {
    bouton.textContent = etat.plateau[indice];
  });
  document.getElementById("message").textContent = message();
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
  afficher();
}

if (typeof document !== "undefined") demarrer();
if (typeof module !== "undefined") module.exports = { etat, jouer, autreJoueur };
