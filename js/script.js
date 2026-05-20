console.log("Site du Giro chargé !");

// =========================
// 🌙 MODE SOMBRE
// =========================

const darkBtn = document.getElementById("darkBtn");

if (darkBtn) {
    darkBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });
}

// =========================
// 📢 MESSAGE DE BIENVENUE
// =========================

window.addEventListener("load", function () {
    alert("Bienvenue sur le site du Giro d’Italia 🚴‍♂️");
});

// =========================
// ❤️ COMPTEUR DE LIKES
// =========================

const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    const likeBtn = document.createElement("button");
    likeBtn.innerHTML = "❤️ Like";
    likeBtn.classList.add("like-btn");

    card.appendChild(likeBtn);

    let count = 0;

    likeBtn.addEventListener("click", function () {
        count++;
        likeBtn.innerHTML = "❤️ Like (" + count + ")";
    });

});