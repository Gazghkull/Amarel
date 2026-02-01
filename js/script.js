const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.15 }
);

reveals.forEach(reveal => observer.observe(reveal));


// ===== COMPTEUR PANIER =====
let cartCount = 0;
const cartCountEl = document.getElementById("cart-count");

function updateCartCount() {
    if(cartCountEl) {
        cartCountEl.textContent = cartCount;
    }
}

// Simulation : pour test, tu pourras lier à l'ajout réel
updateCartCount();

// ===== MENU PRINCIPAL + SOUS-MENU PRODUITS =====
const navLinks = document.querySelectorAll(".nav-left > li > a");
const subMenuLinks = document.querySelectorAll(".sub-menu a");

// Récupère le fichier courant
const currentPage = window.location.pathname.split("/").pop();


// MENU PRINCIPAL
navLinks.forEach(link => {
    const href = link.getAttribute("href");

    // Active uniquement les liens principaux (Accueil / Catalogue / Produits)
    if (href === currentPage || (href === "produits-pg.html" && currentPage.startsWith("produits"))) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

// SOUS-MENU PRODUITS
subMenuLinks.forEach(link => {
    const href = link.getAttribute("href").split("/").pop(); // récupère "produits-pg.html"
    if(href === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

// Toggle sous-menu mobile
const subMenuToggle = document.querySelector(".sub-menu-toggle");
const subMenu = document.querySelector(".sub-menu");

if(subMenuToggle) {
    subMenuToggle.addEventListener("click", () => {
        subMenu.classList.toggle("show");
    });
}