//to update text content
// let glory = document.querySelector(".glory");
// glory.textContent += " everything";
// console.log(glory);

const navbarToggle = document.querySelector(".navbar-toggle");
const navbarMenu = document.querySelector(".navbar-menu");
navbarToggle.addEventListener("click", () => {
    navbarToggle.classList.toggle("active");
    navbarMenu.classList.toggle("active");
})