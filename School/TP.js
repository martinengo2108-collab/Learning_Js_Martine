//7-Gestion de la Portee:var vs let vs const

for (var i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log("Avec var: " + i);
    }, 100);

}

for (let j = 0; j < 3; j++) {
    setTimeout(function () {
        console.log("Avec let :" + j);
    }, 100);

}

// Porquoi la premiere boucle affiche trois fois le chiffre 3 tandis que la seconde affiche 0,1,2:

//8- Structures conditionnelles et Operateur Ternaire

let taillePolice = 11;

//function taille(taillePolice) {
//  if (taillePolice < 12) {
//     console.log("Illisible/ Barriere Severe");
//}
//else if (taillePolice > 12 && taillePolice < 15) {
//  console.log("Lecture Standard")
//}
//else if (taillePolice > 15) {
//  console.log("Confort visuel/Senior")
//}
//}


// Reecrivez cette decision sous forne d'un operateur terniaree imbrique

function taille(taillePolice) {
    return taillePolice < 12 ? "Illisible / Barriere Severe"
        : taillePolice <= 15 ?
            "Lecture Standard" : "Confort Visuel / Senior";
}

console.log(taille(17));

// Implementation de la structure switch(nomPolice) qui associe une police a sa categorie

function nomPolice(taillePolice) {
    switch (true) {
        case (taillePolice < 12):
            return "serif";
        case (taillePolice <= 15):
            return "sans-serif";
        case (taillePolice > 15):
            return "monospace";
    }
}

console.log(nomPolice(10))
// Fonctions,Parametres par Defaut et Operateur Rest
function appliquerZoom(element, facteur = 1.2) {
    produit = element * facteur;
    return produit;
}

function calculerMoyenneTailles(...tailles) {
    total = 0;
    longeur = tailles.length;
    for (let i = 0; i < tailles.length; i++) {
        total = tailles[i] + total;

    }
    return total / longeur;

}

console.log(calculerMoyenneTailles(10, 19, 13, 11, 9));

function show() {
    return arguments;

}
console.log(show("a", "y", "s", "a"));

//commentaire: arguments n'est pas une tableau mais affiche les elements meme si ils ne sont declarerdans la function.

//10- Modelisation objet
const regleTypo = {
    balise: "p",
    famille: "Times New Roman",
    Taille: 12,
    estLisible: function () {
        return this.Taille >= 14 && this.famille !== "Times New Roman";
    }
};
console.log(regleTypo.estLisible())
function ProfilVisuel(nom, zoomDefaut, contrastePrefere) {
    this.nom = nom;
    this.zoomDefaut = zoomDefaut;
    this.contrastePrefere = contrastePrefere;
}
    let profilSenior=new ProfilVisuel("Senior",1.5,"Moyen")
    let profilDaltonien=new ProfilVisuel("Daltonien",1.3,"Bas")

console.log(profilSenior);
console.log(profilDaltonien);
  