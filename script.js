
// Dajiya Portfolio JavaScript

// Welcome message
console.log("Welcome to Dajiya Portfolio!");

// Navigation menu interaction
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        console.log("You visited: " + this.textContent);
    });
});

// Discover More button
const discoverButton = document.querySelector(".btn");

discoverButton.addEventListener("click", function() {
    console.log("Welcome to Dajiya!");
});

// Welcome animation
window.addEventListener("load", function() {
    document.querySelector(".hero-content").style.opacity = "1";
    console.log("Dajiya Portfolio loaded successfully!");
});
