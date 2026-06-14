
const products = [
  {
    id: 1,
    name: "Ribeye Premium",
    price: 450,
    category: "carnes",
    image: "https://images.unsplash.com/photo-1693422660544-014dd9f3ef73"
  },
  {
    id: 2,
    name: "Costillas BBQ",
    price: 380,
    category: "carnes",
    image: "https://images.unsplash.com/photo-1761314015257-aa60929aca82"
  },
  {
    id: 3,
    name: "Medinas Burger",
    price: 220,
    category: "hamburguesas",
    image: "https://i.pinimg.com/1200x/2a/e2/cc/2ae2cca2df5c972d3e3928de84e1bc0e.jpg"
  },
  {
    id: 4,
    name: "Alitas Picantes",
    price: 180,
    category: "entradas",
    image: "https://images.unsplash.com/photo-1600555379765-f82335a7b1b0"
  },
  {
    id: 5,
    name: "Ensalada César",
    price: 150,
    category: "ensaladas",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9"
  },
  {
    id: 6,
    name: "Yaroa",
    price: 250,
    category: "plato fuerte",
    image: "https://i.pinimg.com/1200x/29/1f/ce/291fce81fee5c71cf4bda81cf51ea256.jpg"
  },
  {
    id: 7,
    name: "Pechuga a la golden blue",
    price: 350,
    category: "carne",
    image: "https://i.pinimg.com/1200x/cd/9a/aa/cd9aaa3749c04fe191a70f947d7a2b9e.jpg"
  },
  {
    id: 8,
    name: "Camarones",
    price: 400,
    category: "mariscos",
    image: "https://i.pinimg.com/1200x/7e/96/91/7e96919cfdd482e38d1e73de399451bc.jpg"
  },
  {
    id: 9,
    name: "Bandera Dominicana",
    price: 300,
    category: "plato fuerte",
    image: "https://i.pinimg.com/1200x/c1/f8/35/c1f83510ea37ebb2235e6ea7da02b892.jpg"
  },
  {
    id: 10,
    name: "pescado con tostones",
    price: 350,
    category: "peces",
    image: "https://i.pinimg.com/736x/6e/c1/4f/6ec14f99b0cd00aadebbb9768dfd21fd.jpg"
  }
];

/* =========================
   ESTADO
========================= */
let cart = [];
let currentCategory = "todos";

/* =========================
   NAV CARRITO
========================= */
function scrollToCart() {
  toggleCart();
}

function toggleCart() {
  const overlay = document.getElementById("cartOverlay");
  overlay.classList.toggle("hidden");
  renderCart();;
}

/* =========================
   CHECKOUT
========================= */
function openCheckout() {
  document.getElementById("cartOverlay").classList.add("hidden");
  document.getElementById("checkoutOverlay").classList.remove("hidden");
}

function closeCheckout() {
  document.getElementById("checkoutOverlay").classList.add("hidden");
}

/* =========================
   RENDER MENÚ
========================= */
function renderMenu() {
  const menu = document.getElementById("menu");
  if (!menu) return;

  menu.innerHTML = "";

  const filtered =
    currentCategory === "todos"
      ? products
      : products.filter(p => p.category === currentCategory);

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.image}">
      <div class="card-content">
        <h3>${p.name}</h3>
        <div class="card-footer">
          <span class="price">$${p.price}</span>
          <button onclick="addToCart(${p.id})">Agregar</button>
        </div>
      </div>
    `;

    menu.appendChild(card);
  });
}

/* =========================
   AGREGAR AL CARRITO
========================= */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }

  renderCart();
}

/* =========================
   RENDER CARRITO
========================= */
function renderCart() {
  const container = document.getElementById("cartItems");
  const empty = document.getElementById("cartEmpty");
  const totals = document.getElementById("cartTotals");

  container.innerHTML = "";

  if (cart.length === 0) {
    empty.style.display = "block";
    totals.classList.add("hidden");
    updateBadge(0);
    return;
  }

  empty.style.display = "none";
  totals.classList.remove("hidden");

  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalQty += item.qty;
    totalPrice += item.qty * item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.name} (${item.qty})</span>
      <div>
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;

    container.appendChild(div);
  });

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartTotal").textContent = totalPrice;

  updateBadge(totalQty);
}

/* =========================
   CAMBIAR CANTIDAD
========================= */
function changeQty(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  renderCart();
}

/* =========================
   BADGE NAVBAR
========================= */
function updateBadge(count) {
  const desktop = document.getElementById("cartCountDesktop");
  const mobile = document.getElementById("cartCountMobile");

  if (count > 0) {
    desktop.textContent = count;
    mobile.textContent = count;
    desktop.classList.remove("hidden");
    mobile.classList.remove("hidden");
  } else {
    desktop.classList.add("hidden");
    mobile.classList.add("hidden");
  }
}

/* =========================
   INIT
========================= */
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
});
