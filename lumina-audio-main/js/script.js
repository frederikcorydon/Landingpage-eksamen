"use strict";

const orderBtn = document.getElementById("orderBtn");
const myModal = document.getElementById("myModal");

orderBtn.addEventListener("click", function() {
    myModal.classList.add("active");
});

const speaker = document.getElementById("speaker");
const greenBtn = document.getElementById("greenBtn");

greenBtn.addEventListener("click", function() {
    speaker.src = "img/greenspeaker.png";
});
