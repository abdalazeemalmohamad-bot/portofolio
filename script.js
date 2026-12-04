// Cookie popup
let cookies = confirm(
    "Deze website maakt gebruik van cookies. Wil je cookies toestaan?"
);

// Cookie acceptatie
if (cookies === true) {
    console.log("De gebruiker heeft de cookies geaccepteerd.");
}
// Light and dark mode

const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});
// Hover over afbeeldingen
document.querySelectorAll("img").forEach(function (image) {
    image.addEventListener("mouseenter", function () {
        console.log("De gebruiker hovert over een afbeelding.");
    });
});

// Klikken op links
document.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("De gebruiker heeft op een link geklikt.");
    });
});
// Welkomstbericht op basis van tijd
const uur = new Date().getHours();
let begroeting;

if (uur >= 6 && uur < 12) {
    begroeting = "Goedemorgen!";
} else if (uur >= 12 && uur < 18) {
    begroeting = "Goedemiddag!";
} else if (uur >= 18) {
    begroeting = "Goedeavond!";
} else {
    begroeting = "Goedenacht!";
}

const welkom = document.getElementById("welkom");

if (welkom) {
    welkom.textContent = begroeting;
}
// Hamburger menu

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        hamburger.textContent = isOpen ? "✕" : "☰";
        hamburger.setAttribute("aria-expanded", isOpen);
    });
}