"use strict";

const orderBtn = document.getElementById("orderBtn");
const myModal = document.getElementById("myModal");

orderBtn.addEventListener("click", function() {
    myModal.classList.add("active");
});
