console.log("Script fonctionne");

let nombreBiscuits;
if (localStorage.getItem('nbBiscuitsSauvegarde') === null) {
nombreBiscuits = 0;
}
else
{
    nombreBiscuits = parseInt(localStorage.getItem('nbBiscuitsSauvegarde'));
}

let totalCurseur;
if (localStorage.getItem('nbCurseursSauvegarde') === null) {
totalCurseur = 0;
}
else
{
    totalCurseur = parseInt(localStorage.getItem('nbCurseursSauvegarde'));
}

let totalSouris;
if (localStorage.getItem('nbSourisSauvegarde') === null) {
totalSouris = 1;
}
else
{
    totalSouris = parseInt(localStorage.getItem('nbSourisSauvegarde'));
}

let boutonBiscuit = document.getElementById("biscuit");
let affichageNombreBiscuits = document.getElementById("biscuitNb");

let boutonAchatCurseur = document.getElementById("boutiqueCurseur");
let boutonAchatSouris = document.getElementById("boutiqueSouris");
let affichageNombreCurseur = document.getElementById("biscuitSec");
let affichageNombreSouris = document.getElementById("biscuitClick");
let affichageNombreCurseur2 = document.getElementById("curseurNb");
let affichageNombreSouris2 = document.getElementById("sourisNb");
let prixCurseur = document.getElementById("curTxt2");
let prixSouris = document.getElementById("sourTxt2");
let boutonSauvegarder = document.getElementById("boutiqueInfoSauvegarde");

UpdateValues();
VerifierAchat();

boutonBiscuit.addEventListener("click", CliqueBiscuit);
boutonAchatCurseur.addEventListener("click", AcheterCurseur);
boutonAchatSouris.addEventListener("click", AcheterSouris);
setInterval(CurseursTimer, 1000);
boutonSauvegarder.addEventListener("click", Sauvegarder);

function CliqueBiscuit()
{
    // console.log("le biscuit a été cliqué");
    nombreBiscuits += totalSouris;
    affichageNombreBiscuits.innerText = (nombreBiscuits + " biscuits");
    VerifierAchat();
}

function AcheterCurseur()
{
    if (nombreBiscuits >= CalculPrixCurseur())
    {
        nombreBiscuits -= CalculPrixCurseur();
        affichageNombreBiscuits.innerText = (nombreBiscuits + " biscuits");
        totalCurseur += 1;
        affichageNombreCurseur.innerText = ("par seconde : " + totalCurseur);
        affichageNombreCurseur2.innerText = (totalCurseur);
        prixCurseur.innerText = (CalculPrixCurseur() + " biscuit(s)");
        VerifierAchat();
    }
}

function AcheterSouris()
{
    if (nombreBiscuits >= CalculPrixSouris())
    {
        nombreBiscuits -= CalculPrixSouris();
        affichageNombreBiscuits.innerText = (nombreBiscuits + " biscuits");
        totalSouris += 1;
        affichageNombreSouris.innerText = ("par clic : " + totalSouris)
        affichageNombreSouris2.innerText = (totalSouris);
        prixSouris.innerText = (CalculPrixSouris() + " biscuit(s)");
        VerifierAchat();
    }
}

function CalculPrixCurseur()
{
    // base = Le prix de base
    // alpha = taux de croissance de base (ex: 0{,}12 - 0{,}20).
    // beta = facteur de courbure
    // (ex: 1 pour quasi-exponentiel standard,
    //      <1 pour ralentir la croussance,
    //      >1 pour l'accélérer légèrement).

    const base = 50;
    const alpha = 0.25
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow(totalCurseur, beta));
    return Math.round(prix);
}

function CalculPrixSouris()
{
    // base = Le prix de base
    // alpha = taux de croissance de base (ex: 0{,}12 - 0{,}20).
    // beta = facteur de courbure
    // (ex: 1 pour quasi-exponentiel standard,
    //      <1 pour ralentir la croussance,
    //      >1 pour l'accélérer légèrement).

    const base = 100;
    const alpha = 0.25
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow((totalSouris-1), beta));
    return Math.round(prix);
}

function CurseursTimer()
{
    // console.log("appel de CurseursTimers");
    nombreBiscuits += totalCurseur;
    affichageNombreBiscuits.innerText = (nombreBiscuits + " biscuits");
    VerifierAchat();
}

function VerifierAchat()
{
    if (nombreBiscuits >= CalculPrixCurseur())
    {
        boutonAchatCurseur.classList.add("AchatDispo");
    }
    else
    {
        boutonAchatCurseur.classList.remove("AchatDispo");
    }
        if (nombreBiscuits >= CalculPrixSouris())
    {
        boutonAchatSouris.classList.add("AchatDispo");
    }
    else
    {
        boutonAchatSouris.classList.remove("AchatDispo");
    }
}

function UpdateValues()
{
    affichageNombreCurseur.innerText = ("par seconde : " + totalCurseur);
    affichageNombreCurseur2.innerText = (totalCurseur);
    prixCurseur.innerText = (CalculPrixCurseur() + " biscuit(s)");
    affichageNombreSouris.innerText = ("par clic : " + totalSouris);
    affichageNombreSouris2.innerText = (totalSouris);
    prixSouris.innerText = (CalculPrixSouris() + " biscuit(s)");
    affichageNombreBiscuits.innerText = (nombreBiscuits + " biscuits");
}

function Sauvegarder()
{
    localStorage.setItem('nbBiscuitsSauvegarde', nombreBiscuits);
    localStorage.setItem('nbCurseursSauvegarde', totalCurseur);
    localStorage.setItem('nbSourisSauvegarde', totalSouris);
}