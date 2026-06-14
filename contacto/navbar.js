let currentPage = "home";
let cartItemCount = 0;

/* -------- Navegación General -------- */
function navigateTo(page) {
  currentPage = page;
  updateActiveLinks();

  // Aquí puedes cambiar secciones HTML reales:
  console.log("Navegar a =>", page);
}

/* Para mobile */
function navigateMobile(page) {
  navigateTo(page);
  toggleMobileMenu(false);
}

/* -------- Actualizar navegación -------- */
function updateActiveLinks() {
  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === currentPage);
  });

  // Mostrar carrito solo si estás en "menu"
  const desktopCart = document.getElementById("cartButtonDesktop");
  const mobileCart = document.getElementById("cartButtonMobile");

  if (currentPage === "menu") {
    desktopCart.style.display = "block";
    mobileCart.style.display = "block";
  } else {
    desktopCart.style.display = "none";
    mobileCart.style.display = "none";
  }
}

updateActiveLinks();

/* -------- Carrito -------- */
function setCartCount(n) {
  cartItemCount = n;

  const badgeDesk = document.getElementById("cartCountDesktop");
  const badgeMob = document.getElementById("cartCountMobile");

  if (n > 0) {
    badgeDesk.textContent = n;
    badgeDesk.classList.remove("hidden");

    badgeMob.textContent = n;
    badgeMob.classList.remove("hidden");
  } else {
    badgeDesk.classList.add("hidden");
    badgeMob.classList.add("hidden");
  }
}

// Scroll al carrito
function scrollToCart() {
  const cartSection = document.getElementById("cart-section");
  if (cartSection) {
    cartSection.scrollIntoView({ behavior: "smooth" });
  }
}

/* -------- Mobile Menu -------- */

const mobileMenu = document.getElementById("mobileMenu");
const mobileToggle = document.getElementById("mobileMenuToggle");

function toggleMobileMenu(forceState) {
  const isOpen = forceState !== undefined ? forceState : mobileMenu.classList.contains("hidden");
  
  if (isOpen) {
    mobileMenu.classList.remove("hidden");
    document.getElementById("iconMenu").classList.add("hidden");
    document.getElementById("iconClose").classList.remove("hidden");
  } else {
    mobileMenu.classList.add("hidden");
    document.getElementById("iconMenu").classList.remove("hidden");
    document.getElementById("iconClose").classList.add("hidden");
  }
}

mobileToggle.addEventListener("click", () => toggleMobileMenu());
