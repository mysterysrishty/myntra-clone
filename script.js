console.log("Myntra clone — Fashion That Speaks!");

// ── DATA ─────────────────────────────────────────────────────────────────────
const products = [
  { id:1,  brand:"H&M",      name:"Slim Fit Cotton T-Shirt",      price:599,  mrp:1299, emoji:"👕", badge:"50% OFF", category:"men",    tag:"sale",  rating:4.3, reviews:1240 },
  { id:2,  brand:"Zara",     name:"Floral Wrap Midi Dress",        price:2499, mrp:4999, emoji:"👗", badge:"NEW",     category:"women",  tag:"new",   rating:4.6, reviews:856  },
  { id:3,  brand:"Nike",     name:"Air Max Running Shoes",         price:4999, mrp:7995, emoji:"👟", badge:"37% OFF", category:"men",    tag:"sale",  rating:4.8, reviews:3421 },
  { id:4,  brand:"Puma",     name:"Girls Graphic Tee",             price:699,  mrp:1299, emoji:"🧒", badge:"NEW",     category:"kids",   tag:"new",   rating:4.2, reviews:342  },
  { id:5,  brand:"Levi's",   name:"Mid-Rise Slim Jeans",           price:1799, mrp:3499, emoji:"👖", badge:"48% OFF", category:"women",  tag:"sale",  rating:4.5, reviews:2103 },
  { id:6,  brand:"Adidas",   name:"Training Track Jacket",         price:2999, mrp:4999, emoji:"🧥", badge:"40% OFF", category:"men",    tag:"sale",  rating:4.4, reviews:987  },
  { id:7,  brand:"Only",     name:"Ruffle Sleeve Blouse",          price:1299, mrp:2499, emoji:"👚", badge:"NEW",     category:"women",  tag:"new",   rating:4.3, reviews:561  },
  { id:8,  brand:"Roadster", name:"Boys Printed Hoodie",           price:899,  mrp:1799, emoji:"🏃", badge:"50% OFF", category:"kids",   tag:"sale",  rating:4.1, reviews:298  },
  { id:9,  brand:"Mango",    name:"Satin Slip Skirt",              price:1999, mrp:3499, emoji:"🩳", badge:"NEW",     category:"women",  tag:"new",   rating:4.7, reviews:723  },
  { id:10, brand:"UCB",      name:"Chino Slim Trousers",           price:1499, mrp:2999, emoji:"👔", badge:"50% OFF", category:"men",    tag:"sale",  rating:4.2, reviews:1456 },
  { id:11, brand:"H&M",      name:"Girls Floral Summer Dress",     price:799,  mrp:1599, emoji:"🎀", badge:"NEW",     category:"kids",   tag:"new",   rating:4.4, reviews:412  },
  { id:12, brand:"Zara",     name:"Linen Relaxed Blazer",          price:3499, mrp:5999, emoji:"🤵", badge:"42% OFF", category:"men",    tag:"sale",  rating:4.6, reviews:634  },
];

// ── STATE ─────────────────────────────────────────────────────────────────────
let cart          = [];   // { ...product, qty }
let wishlist      = [];   // product ids
let currentFilter = "all";
let searchQuery   = "";

// ── HELPERS ───────────────────────────────────────────────────────────────────
function getDiscount(price, mrp) {
  return Math.round((1 - price / mrp) * 100);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

// ── RENDER PRODUCTS ───────────────────────────────────────────────────────────
function renderProducts(list) {
  const grid = document.getElementById("productGrid");

  if (!list.length) {
    grid.innerHTML = `<div class="no-results">No products found. Try a different search or filter.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const disc   = getDiscount(p.price, p.mrp);
    const liked  = wishlist.includes(p.id);
    return `
      <div class="product-card" id="card-${p.id}">
        <div class="product-img">
          ${p.badge ? `<div class="p-badge">${p.badge}</div>` : ""}
          <button class="wishlist-btn ${liked ? "liked" : ""}" id="wish-${p.id}"
            onclick="toggleWishlist(${p.id}, event)">
            <i class="fa${liked ? "-solid" : "-regular"} fa-heart"></i>
          </button>
          <span style="font-size:88px">${p.emoji}</span>
        </div>
        <div class="product-info">
          <div class="product-brand">${p.brand}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-price">
            <span class="price-new">₹${p.price.toLocaleString("en-IN")}</span>
            <span class="price-old">₹${p.mrp.toLocaleString("en-IN")}</span>
            <span class="price-off">(${disc}% OFF)</span>
          </div>
          <div class="product-rating">
            <span class="rating-pill">★ ${p.rating}</span>
            <span class="rating-count">${p.reviews.toLocaleString("en-IN")}</span>
          </div>
          <button class="add-btn" onclick="addToCart(${p.id})">
            <i class="fa fa-bag-shopping"></i> Add to Bag
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// ── FILTER ────────────────────────────────────────────────────────────────────
function filterProducts(f, btn) {
  currentFilter = f;

  // update active button
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) {
    btn.classList.add("active");
  } else {
    // called from category cards / nav — find matching button if any
    const match = [...document.querySelectorAll(".filter-btn")]
      .find(b => b.textContent.trim().toLowerCase() === f.toLowerCase());
    if (match) match.classList.add("active");
  }

  applyFilters();

  // scroll to products section
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ── SEARCH ────────────────────────────────────────────────────────────────────
function searchProducts(q) {
  searchQuery = q.toLowerCase().trim();
  applyFilters();
}

// ── APPLY FILTERS ─────────────────────────────────────────────────────────────
function applyFilters() {
  let list = [...products];

  if (currentFilter !== "all") {
    list = list.filter(p => p.category === currentFilter || p.tag === currentFilter);
  }

  if (searchQuery) {
    list = list.filter(p =>
      p.brand.toLowerCase().includes(searchQuery) ||
      p.name.toLowerCase().includes(searchQuery)
    );
  }

  renderProducts(list);
}

// ── WISHLIST ──────────────────────────────────────────────────────────────────
function toggleWishlist(id, e) {
  e.stopPropagation();
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    showToast("Added to Wishlist ♥");
  } else {
    wishlist.splice(idx, 1);
    showToast("Removed from Wishlist");
  }
  // re-render to reflect heart state
  applyFilters();
}

// ── CART ──────────────────────────────────────────────────────────────────────
function addToCart(id) {
  const product  = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty++;
    showToast(`${product.brand} quantity updated (×${existing.qty})`);
  } else {
    cart.push({ ...product, qty: 1 });
    showToast(`${product.brand} added to bag! 🛍️`);
  }

  updateCartBar();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartBar();
  showToast("Item removed from bag");
}

function toggleCart() {
  if (!cart.length) {
    showToast("Your bag is empty — add some items first!");
  } else {
    showToast(`${cart.reduce((s, i) => s + i.qty, 0)} items in your bag`);
  }
}

// ── UPDATE CART BAR ───────────────────────────────────────────────────────────
function updateCartBar() {
  const totalQty    = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // badge
  document.getElementById("cartBadge").textContent = totalQty;

  // bar counts
  document.getElementById("cartBarCount").textContent =
    totalQty === 0 ? "Your bag is empty" : `${totalQty} item${totalQty > 1 ? "s" : ""}`;
  document.getElementById("cartBarTotal").textContent =
    totalQty === 0 ? "₹0" : `₹${totalAmount.toLocaleString("en-IN")}`;

  // chips
  const chipsEl = document.getElementById("cartBarItems");
  if (!cart.length) {
    chipsEl.innerHTML = `<span style="font-size:13px;color:rgba(255,255,255,.35);padding-left:8px;">
      Add items to see them here</span>`;
    return;
  }

  chipsEl.innerHTML = cart.map(item => `
    <div class="cart-item-chip">
      <span class="chip-emoji">${item.emoji}</span>
      <div class="chip-info">
        <span class="chip-brand">${item.brand} ×${item.qty}</span>
        <span class="chip-price">₹${(item.price * item.qty).toLocaleString("en-IN")}</span>
      </div>
      <button class="chip-remove" onclick="removeFromCart(${item.id})" title="Remove">×</button>
    </div>
  `).join("");
}

// ── PLACE ORDER ───────────────────────────────────────────────────────────────
function placeOrder() {
  if (!cart.length) {
    showToast("Your bag is empty!");
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  showToast(`🎉 Order placed! ₹${total.toLocaleString("en-IN")} will be charged.`);
  cart = [];
  updateCartBar();
}

// ── INIT ──────────────────────────────────────────────────────────────────────
renderProducts(products);
updateCartBar();
