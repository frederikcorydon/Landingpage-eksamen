"use strict";

const orderBtn = document.getElementById("orderBtn");
const myModal = document.getElementById("myModal");
const closeBtn = document.querySelector(".close");

// Åbner modalvinduet
orderBtn.addEventListener("click", function() {
    myModal.classList.add("active");
});

// Lukker modalvinduet
closeBtn.addEventListener("click", function() {
    myModal.classList.remove("active");
});
