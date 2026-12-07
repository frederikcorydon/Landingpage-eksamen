"use strict";

const orderBtn = document.getElementById("orderBtn");
const myModal = document.getElementById("myModal");
const closeBtn = document.querySelector(".close");

// Åbner modal
orderBtn.addEventListener("click", function() {
    myModal.classList.add("active");
});

// Lukker modal
closeBtn.addEventListener("click", function() {
    myModal.classList.remove("active");
});

const speaker = document.getElementById("speaker");
const productArea = document.querySelector(".hero-product-area");

const greenBtn = document.getElementById("greenBtn");
const pinkBtn = document.getElementById("pinkBtn");
const purpleBtn = document.getElementById("purpleBtn");
const beigeBtn = document.getElementById("beigeBtn");

// Få den sorte ring til at følge den valgte farve
const colorButtons = document.querySelectorAll(".color-picker button");

function updateActiveColor(selectedButton) {
    colorButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    selectedButton.classList.add("active");
}

greenBtn.addEventListener("click", function() {
    speaker.src = "img/greenspeaker.png";
    updateActiveColor(greenBtn);
    productArea.style.setProperty("--glow", "rgb(87, 114, 83)");
});

pinkBtn.addEventListener("click", function() {
    speaker.src = "img/pink--removebg-preview.png";
    updateActiveColor(pinkBtn);
    productArea.style.setProperty("--glow", "rgba(214, 159, 172, 0.65)");
});

purpleBtn.addEventListener("click", function() {
    speaker.src = "img/purplespeaker.png";
    updateActiveColor(purpleBtn);
    productArea.style.setProperty("--glow", "rgb(181, 154, 203)");
});

beigeBtn.addEventListener("click", function() {
    speaker.src = "img/beigespeaker.png";
    updateActiveColor(beigeBtn);
    productArea.style.setProperty("--glow", "#D6CEAC");
});

// Lifestyle Carousel

//laver funktionen updateActiveCard og forEach loop der skal fremhæve det midterste kort
function updateActiveCard() {

    const cards = carouselCards.querySelectorAll(".carousel-card");

    cards.forEach(function(card) {
        card.classList.remove("active");
    });

    cards[1].classList.add("active"); // Husk, at JavaScript tæller fra 0. Derfor er cards[1] det andet element.
}

// Opretter funktion til prik indikatorerne
function updateDots() {

    carouselDots.forEach(function(dot) {
        dot.classList.remove("active");
    });

    carouselDots[activeIndex].classList.add("active");

}


// Højre navigationspil
const carouselCards = document.querySelector(".carousel-cards"); // Containeren med alle tre billedkort

const leftArrow = document.querySelector(".carousel-arrow-left");  // Venstre billedpil

const rightArrow = document.querySelector(".carousel-arrow-right"); // Højre billedpil

rightArrow.addEventListener("click", function() {

    carouselCards.appendChild(carouselCards.firstElementChild); // appendChild placerer elementet bagerst.
    activeIndex = activeIndex + 1;

    if (activeIndex < 0) {
    activeIndex = 2;
    }

    updateActiveCard();
    updateDots();

    });
// activeIndex = activeIndex + 1;  
// Her lægger vi 1 til variablens nuværende værdi, så vi bevæger brugeren videre til næste indikator.

// if (activeIndex > 2) {activeIndex = 0;}  
// Her fortæller vi JavaScript, at hvis værdien bliver større end 2, skal vi starte forfra ved 0. Det sikrer, at indikatorerne fortsætter i et loop.

// Venstre navigationspil
leftArrow.addEventListener("click", function() {

    carouselCards.prepend(carouselCards.lastElementChild); // prependChild placerer elementet forrest.
    activeIndex = activeIndex - 1;

    if (activeIndex > 2) {
    activeIndex = 0;
    }

    updateActiveCard();
    updateDots();

});
// activeIndex = activeIndex - 1; = Vi trækker 1 fra variablens værdi

// if (activeIndex < 0) {activeIndex = 2;} = 
// Hvis værdien bliver mindre end 0, hopper vi tilbage til den sidste indikator


// Carousel-dots gøres aktive, så de følger billederne
const carouselDots = document.querySelectorAll(".carousel-dot");
let activeIndex = 1; // Holder styr på hvilken indikator der skal være aktiv

// JavaScript tæller fra 0. Derfor har den midterste indikator indeks 1. 
// Der bruges let og ikke const, fordi værdien af activeIndex skal ændre sig, når brugeren klikker på navigationspilene.

// Skjuler navigationspilen ved scrolling
const scrollArrow = document.getElementById("scrollArrow");

window.addEventListener("scroll", function() {
    if (window.scrollY > 100) {
        scrollArrow.classList.add("hidden");
    } else {
        scrollArrow.classList.remove("hidden");
    }
});

