let total = 0;
const compteur = document.getElementById("compteur");
const boutons = document.querySelectorAll(".ajouter");
boutons.forEach(function (bouton) {
 bouton.addEventListener("click", function () {
 total = total + 1;
 compteur.textContent = total;
 });
});