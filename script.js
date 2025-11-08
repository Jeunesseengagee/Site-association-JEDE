// Petit message de bienvenue dans la console
console.log("Bienvenue sur le site de notre association !");

// Une alerte qui s'affiche quand la page se charge
alert("Bienvenue sur le site de notre association !");

// Exemple d'interactivité : changer le titre en cliquant dessus
const titre = document.querySelector("h1");

titre.addEventListener("click", () => {
    titre.textContent = "Merci de visiter notre site 🌟";
    titre.style.color = "#1565c0";
});