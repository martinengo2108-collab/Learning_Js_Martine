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

// Structures conditionnelles et Operateur Ternaire

taillePolice = 11;

function taille(taillePolice) {
    if (taillePolice < 12) {
        console.log("Illisible/ Barriere Sevet=ur");
    }
    else if (taillePolice > 12 && taillePolice < 15) {
        console.log("Lecture Standard")
    }
    else if (taillePolice > 15) {
        console.log("Confort visuel/Senior")
    }
}







// Fonctions,Parametres par Defaut et Operateur