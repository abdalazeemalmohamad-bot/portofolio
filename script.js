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