// Cookie popup
let cookies = confirm(
    "Deze website maakt gebruik van cookies. Wil je cookies toestaan?"
);

// Cookie acceptatie
if (cookies === true) {
    console.log("De gebruiker heeft de cookies geaccepteerd.");
}