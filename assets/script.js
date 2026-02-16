// --- Données du slider ---
const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
];

// --- Sélection des éléments du DOM ---
const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");
const arrowLeft = document.querySelector(".arrow_left");
const arrowRight = document.querySelector(".arrow_right");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;

// --- Créer les bullet points (dots) ---
function createDots() {
  dotsContainer.innerHTML = "";

  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === currentIndex) dot.classList.add("dot_selected");
    dotsContainer.appendChild(dot);
  }
}

// --- Mettre à jour l'image + texte + dot actif ---
function updateSlider() {
  bannerImg.src = `./assets/images/slideshow/${slides[currentIndex].image}`;
  bannerText.innerHTML = slides[currentIndex].tagLine;

  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("dot_selected", i === currentIndex);
  });
}

// --- Event listeners sur les flèches ---
arrowRight.addEventListener("click", () => {
  // défilement infini : si on dépasse la dernière, on revient à 0
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider();
});

arrowLeft.addEventListener("click", () => {
  // défilement infini : si on passe sous 0, on va à la dernière
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider();
});

// Initialisation
createDots();
updateSlider();
