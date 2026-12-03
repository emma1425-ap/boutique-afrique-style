const formulaire = document.getElementById("formulaire");
const resultat = document.getElementById("resultat");
formulaire.addEventListener("submit", function (event) {
event.preventDefault();
const nom = document.getElementById("nom").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();
if (nom === "" || email === "" || message === "") {
resultat.textContent = "Veuillez remplir tous les champs.";
resultat.className = "erreur";
return;
}
resultat.textContent = "Merci " + nom + ", votre message a bien été envoyé.";
resultat.className = "succes";
Boutique Afrique Style - Guide du membre C Page 4
formulaire.reset();
});