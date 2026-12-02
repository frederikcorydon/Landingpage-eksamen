"use strict";

const orderBtn = document.getElementById("orderBtn");
const myModal = document.getElementById("myModal");

orderBtn.addEventListener("click", function() {
    myModal.classList.add("active");
});

const speaker = document.getElementById("speaker");

const greenBtn = document.getElementById("greenBtn");
const pinkBtn = document.getElementById("pinkBtn");
const purpleBtn = document.getElementById("purpleBtn");
const beigeBtn = document.getElementById("beigeBtn");

greenBtn.addEventListener("click", function() {
    speaker.src = "img/greenspeaker.png";
    speaker.src = "img/pink-.png";
    speaker.src = "img/purplespeaker.png";
    speaker.src = "img/beigespeaker.png";
});
