const products = [
  {id:1,name:"Cloud Knit Throw",category:"Home",price:3499,oldPrice:4299,tag:"BESTSELLER",detail:"Oat · Cotton blend",image:"photo-1600210492486-724fe5c67fb0"},
  {id:2,name:"Everyday Ceramic Set",category:"Home",price:1899,tag:"NEW",detail:"Ivory · Stoneware",image:"photo-1490312278390-ab64016e0aa9"},
  {id:3,name:"Arc Shoulder Bag",category:"Accessories",price:4299,tag:"POPULAR",detail:"Cocoa · Everyday carry",image:"photo-1584917865442-de89df76afd3"},
  {id:4,name:"Sculptural Table Lamp",category:"Home",price:5299,oldPrice:5999,tag:"LIMITED",detail:"Sand · Ambient lighting",image:"photo-1507473885765-e6ed057f782c"},
  {id:5,name:"Daily Carry Bottle",category:"Lifestyle",price:1299,detail:"Sage · Reusable",image:"photo-1602143407151-7111542de6e8"},
  {id:6,name:"Weekend Tote",category:"Accessories",price:2399,oldPrice:2899,tag:"SALE",detail:"Canvas · Everyday carry",image:"photo-1590874103328-eac38a683ce7"}
];
const money = value => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
const photo = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=850&q=85`;
let category = "All";
let cart = {};
try { cart = JSON.parse(localStorage.getItem("forma-cart") || "{}"); } catch { cart = {}; }

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}
function saveCart() {
  localStorage.setItem("forma-cart", JSON.stringify(cart));
  updateCart();
}
function renderProducts() {
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(p => (category === "All" || p.category === category) &&
    `${p.name} ${p.category} ${p.detail}`.toLowerCase().includes(term));
  document.querySelector("#result-count").textContent = `${visible.length} considered pieces`;
  grid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${photo(p.image)}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        <button class="add-button" data-add="${p.id}">Add to bag <span>＋</span></button>
      </div>
      <div class="product-meta"><div><h3>${p.name}</h3><p>${p.detail}</p></div>
        <div class="price">${money(p.price)}${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}</div>
      </div>
    </article>`).join("") : `<div class="empty-state">No products found. Try another search.</div>`;
}
function updateCart() {
  const entries = products.filter(p => cart[p.id]).map(p => ({...p,qty:cart[p.id]}));
  const count = entries.reduce((sum,p) => sum + p.qty, 0);
  const total = entries.reduce((sum,p) => sum + p.price*p.qty, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  const items = document.querySelector("#cart-items");
  const footer = document.querySelector("#cart-footer");
  if (!entries.length) {
    items.innerHTML = `<div class="empty-cart"><h3>Your bag is taking a breather.</h3><p>Find something lovely to bring home.</p></div>`;
    footer.innerHTML = "";
    return;
  }
  items.innerHTML = entries.map(p => `<div class="cart-row">
    <img src="${photo(p.image)}" alt="${p.name}">
    <div><h3>${p.name}</h3><p>${p.detail}</p><strong>${money(p.price)}</strong>
      <div class="quantity"><button data-change="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${p.qty}</span><button data-change="${p.id}" data-delta="1" aria-label="Increase quantity">＋</button></div>
    </div><button class="remove" data-remove="${p.id}">Remove</button>
  </div>`).join("");
  footer.innerHTML = `<div class="subtotal"><span>Subtotal</span><strong>${money(total)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button class="checkout" id="checkout">Continue to checkout ↗</button>`;
}
document.querySelector("#filters").addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (!button) return;
  category = button.dataset.category;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  renderProducts();
});
search.addEventListener("input", renderProducts);
grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  showToast(`${products.find(p => p.id === id).name} added to your bag`);
});
document.querySelector("#cart-items").addEventListener("click", e => {
  const change = e.target.closest("[data-change]");
  const remove = e.target.closest("[data-remove]");
  if (change) {
    const id = Number(change.dataset.change);
    cart[id] = (cart[id] || 0) + Number(change.dataset.delta);
    if (cart[id] <= 0) delete cart[id];
    saveCart();
  }
  if (remove) {
    delete cart[Number(remove.dataset.remove)];
    saveCart();
  }
});
document.querySelector("#cart-footer").addEventListener("click", e => {
  if (e.target.id === "checkout") showToast("Demo checkout — connect a payment provider to accept orders.");
});
const overlay = document.querySelector("#cart-overlay");
document.querySelector("#open-cart").addEventListener("click", () => { overlay.hidden = false; });
document.querySelector("#close-cart").addEventListener("click", () => { overlay.hidden = true; });
overlay.addEventListener("click", e => { if (e.target === overlay) overlay.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") overlay.hidden = true; });
document.querySelector("#newsletter-form").addEventListener("submit", e => {
  e.preventDefault();
  document.querySelector("#form-message").textContent = "Thanks for joining the Forma list!";
  e.target.reset();
});
renderProducts();
updateCart();
