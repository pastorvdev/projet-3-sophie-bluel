// ==========================
// Récupération et affichage dynamique des projets
// ==========================

// 1. Sélectionne le conteneur de la galerie
const gallery = document.querySelector(".gallery");

// 2. Fonction pour récupérer les projets depuis le backend
async function fetchWorks() {
  try {
    const response = await fetch("http://localhost:5678/api/works");
    const works = await response.json(); // conversion JSON
    displayWorks(works); // afficher les projets
  } catch (error) {
    console.error("Erreur lors de la récupération des travaux :", error);
  }
}

// 3. Fonction pour générer dynamiquement le HTML
function displayWorks(works) {
  gallery.innerHTML = ""; // vide la galerie avant d'ajouter les projets

  works.forEach(work => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    const caption = document.createElement("figcaption");

    img.src = work.imageUrl;
    img.alt = work.title;
    caption.textContent = work.title;

    figure.appendChild(img);
    figure.appendChild(caption);
    gallery.appendChild(figure);
  });
}

// 4. Exécute la récupération au chargement
fetchWorks();
