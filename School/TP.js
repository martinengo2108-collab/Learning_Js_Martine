//Gestion de la Portee:var vs let vs const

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

// Structures conditionnelles et Operateur Ternaire

//taillePolice = 11;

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
            "Lecture Standard" :  "Confort Visuel / Senior";
}

console.log(taille(17));

// Implementation de la structure switch(nomPolice) qui associe une police a sa categorie

function nomPolice(taillePolice){
    switch(taillePolice){
        case (taillePolice<12):
            return "serif";
        case (taillePolice<=15):
            return "sans-serif";
        case (taillePolice>15):
            return "monospace";
    }
}
// Fonctions,Parametres par Defaut et Operateur