/* Shared across every page: header/nav, cart drawer, and category filtering.
   Include this after products.js (if the page has a catalog) and call
   initSite('pageKey') at the bottom of the page. */

const INSTAGRAM_HANDLE = "wavewears_";

const NOTIFY_FORM_ENDPOINT = "https://formspree.io/f/mwlezqja";


const HERO_IMAGES = [
  "images/homepage/hero-1.png",
  //"images/homepage/hero-2.jpeg",
  "images/homepage/hero-3.jpg",
  //"images/homepage/hero-4.jpeg",
  //"images/homepage/hero-5.jpg"
];
const HERO_SLIDE_INTERVAL_MS = 7000;


const REVIEWS = [{
    name: "Rohan .",
    rating: 5,
    text: "Quality was way better than I expected for the price. Fit true to size too.",
    screenshot: "images/reviews/review1.jpeg"
  },
  {
    name: "Ananya .",
    rating: 5,
    text: "Ordered a custom jersey, came out clean. Guy replies quick on Instagram too.",
    screenshot: "images/reviews/review2.jpeg"
  },
  {
    name: "Vikram .",
    rating: 4,
    text: "Good stuff, took a few days longer than expected but was worth the wait.",
    screenshot: "images/reviews/review3.jpeg"
  },
  {
    name: "Sumit",
    rating: 5,
    text: "Got my first jersey from them and was not disappointed.",
    screenshot: "images/reviews/review4.jpeg"
  },

];

const NAV_LINKS = [{
    key: "home",
    label: "Home",
    href: "index.html"
  },
  {
    key: "fan",
    label: "Fan version",
    href: "fan-version.html"
  },
  {
    key: "shorts",
    label: "Shorts sets",
    href: "shorts-sets.html"
  },
  {
    key: "player",
    label: "Player version",
    href: "player-version.html"
  },
  {
    key: "retro",
    label: "Retro",
    href: "retro.html"
  },
  {
    key: "embroidered",
    label: "Embroidered",
    href: "embroidered.html"
  },
  {
    key: "clearance",
    label: "Clearance",
    href: "clearance.html"
  },
  {
    key: "support",
    label: "Support",
    href: "support.html"
  },
];

let cart = JSON.parse(localStorage.getItem("wavewears_cart") || "{}");
let showOutOfStock = true;

function saveCart() {
  localStorage.setItem("wavewears_cart", JSON.stringify(cart));
}

function initHeader(pageKey) {
  const header = document.getElementById("site-header");
  if (!header) return;
  header.innerHTML = `
    <div class="brand">
      <h1 class="display">WAVE<span>WEARS</span></h1>
      <p>Matchday kits, curated</p>
    </div>
    <nav class="site-nav">
      ${NAV_LINKS.map(l => `<a href="${l.href}" class="${l.key === pageKey ? "active" : ""}">${l.label}</a>`).join("")}
    </nav>
    <button id="cart-toggle" onclick="openCart()">Cart (<span id="cart-count">0</span>)</button>
  `;
}

function initCartDrawer() {
  const mount = document.getElementById("site-cart");
  if (!mount) return;
  mount.innerHTML = `
    <div id="overlay" onclick="closeCartOverlay(event)">
      <div id="drawer" onclick="event.stopPropagation()">
        <div class="drawer-head">
          <h2 class="display">CART</h2>
          <button id="close-cart" onclick="closeCart()">&times;</button>
        </div>
        <div id="cart-items"></div>
      </div>
    </div>
  `;
}

function renderCart() {
  const itemsEl = document.getElementById("cart-items");
  if (!itemsEl || typeof PRODUCTS === "undefined") {
    const countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = Object.values(cart).reduce((s, q) => s + q, 0);
    return;
  }
  const entries = Object.entries(cart)
    .map(([id, qty]) => ({
      ...PRODUCTS.find(p => p.id === Number(id)),
      qty
    }))
    .filter(i => i.id);
  const count = entries.reduce((s, i) => s + i.qty, 0);
  const total = entries.reduce((s, i) => s + i.qty * i.price, 0);

  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = count;

  if (entries.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart">Empty. Add some kits.</p>';
    return;
  }

  let html = "";
  entries.forEach(item => {
    html += `
      <div class="cart-item">
        <div>
          <div class="name">${item.name}</div>
          <div class="unit-price">Rs.${item.price} each</div>
        </div>
        <div class="qty-controls">
          <button onclick="removeFromCart(${item.id})">-</button>
          <span>${item.qty}</span>
          <button onclick="addToCart(${item.id})">+</button>
        </div>
      </div>
    `;
  });

  html += `
    <div class="cart-total-row">
      <span class="label">Total</span>
      <span class="amount">Rs.${total}</span>
    </div>
    <button id="checkout-btn" onclick="checkoutViaInstagram()">Checkout via Instagram DM</button>
    <button id="copy-btn" onclick="copyOrder()"><span id="copy-label">Copy order text</span></button>
    <p class="hint">This opens your Instagram DMs with @${INSTAGRAM_HANDLE} and copies the order to your clipboard — just paste it in.</p>
  `;
  itemsEl.innerHTML = html;
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  if (cart[id] <= 1) delete cart[id];
  else cart[id] -= 1;
  saveCart();
  renderCart();
}

function buildOrderText() {
  const entries = Object.entries(cart)
    .map(([id, qty]) => ({
      ...PRODUCTS.find(p => p.id === Number(id)),
      qty
    }))
    .filter(i => i.id);
  const total = entries.reduce((s, i) => s + i.qty * i.price, 0);
  const lines = entries.map(i => `${i.qty}x ${i.name} - Rs.${i.price * i.qty}`);
  return `Hi wavewears! I'd like to order:\n${lines.join("\n")}\n\nTotal: Rs.${total}`;
}

function copyOrder() {
  const text = buildOrderText();
  navigator.clipboard.writeText(text).catch(() => {});
  const label = document.getElementById("copy-label");
  if (label) {
    label.textContent = "Copied — paste it in the DM";
    setTimeout(() => {
      if (label) label.textContent = "Copy order text";
    }, 1800);
  }
}

function checkoutViaInstagram() {
  copyOrder();
  window.open(`https://ig.me/m/${INSTAGRAM_HANDLE}`, "_blank");
}

function openCart() {
  document.getElementById("overlay").classList.add("open");
}

function closeCart() {
  document.getElementById("overlay").classList.remove("open");
}

function closeCartOverlay(e) {
  if (e.target.id === "overlay") closeCart();
}

/* Category page catalog rendering (fan / shorts / player / retro / embroidered / clearance) */
function ensureStockToggle(category) {
  const filtersDiv = document.querySelector(".filters");
  if (!filtersDiv || document.getElementById("stock-toggle")) return;
  const row = document.createElement("div");
  row.className = "stock-toggle-row";
  row.innerHTML = `
    <label class="switch">
      <input type="checkbox" id="stock-toggle" ${showOutOfStock ? "checked" : ""} />
      <span class="slider"></span>
    </label>
    <span class="switch-label">Show out of stock</span>
  `;
  filtersDiv.appendChild(row);
  document.getElementById("stock-toggle").addEventListener("change", (e) => {
    showOutOfStock = e.target.checked;
    renderProducts(category);
  });
}

function renderProducts(category) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  let list = PRODUCTS.filter(p => p.category === category);
  if (!showOutOfStock) list = list.filter(p => p.sizes && p.sizes.length > 0);

  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = '<div class="empty-msg">No jerseys in this category yet.</div>';
    return;
  }

  list.forEach(p => {
    const inStock = p.sizes && p.sizes.length > 0;
    const card = document.createElement("div");
    card.className = "card" + (inStock ? "" : " out-of-stock");
    card.innerHTML = `
      ${p.image
        ? `<img class="card-img" src="${p.image}" alt="${p.name}" onclick="openProductLightbox(this.src, this.alt)">`
  : `<div class="card-img placeholder-img">No image yet</div>`}
      <h3>${p.name}</h3>
      <div class="tags">
        ${inStock
          ? p.sizes.map(s => `<span class="tag">${s}</span>`).join("")
          : '<span class="tag stock-tag">out of stock</span>'}
      </div>
      <div class="row">
        <span class="price">Rs.${p.price}</span>
        ${inStock
          ? `<button class="add-btn" onclick="addToCart(${p.id})">Add to cart</button>`
          : `<button class="notify-btn" onclick="openNotifyModal(${p.id})">Notify me</button>`}
      </div>
    `;
    grid.appendChild(card);
  });
}

function initCatalog(category) {
  ensureStockToggle(category);
  renderProducts(category);
}

/* Out-of-stock "notify me" modal */
function initNotifyModal() {
  if (document.getElementById("notify-overlay")) return;
  const mount = document.createElement("div");
  mount.innerHTML = `
    <div id="notify-overlay" onclick="closeNotifyOverlay(event)">
      <div id="notify-box" onclick="event.stopPropagation()">
        <div class="drawer-head">
          <h2 class="display" id="notify-title">NOTIFY ME</h2>
          <button id="close-notify" onclick="closeNotifyModal()">&times;</button>
        </div>
        <p class="notify-sub" id="notify-product-name"></p>
        <form id="notify-form" onsubmit="submitNotify(event)">
          <div class="notify-method">
            <label><input type="radio" name="method" value="email" checked onchange="updateNotifyPlaceholder()"> Email</label>
            <label><input type="radio" name="method" value="sms" onchange="updateNotifyPlaceholder()"> SMS</label>
          </div>
          <input type="text" id="notify-contact" placeholder="you@example.com" required />
          <button type="submit" id="notify-submit-btn">Notify me when back in stock</button>
          <p id="notify-status" class="hint"></p>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(mount.firstElementChild);
}

let notifyProductId = null;

function openNotifyModal(productId) {
  initNotifyModal();
  notifyProductId = productId;
  const product = PRODUCTS.find(p => p.id === productId);
  document.getElementById("notify-product-name").textContent = product ? product.name : "";
  document.getElementById("notify-status").textContent = "";
  document.getElementById("notify-overlay").classList.add("open");
}

function closeNotifyModal() {
  const overlay = document.getElementById("notify-overlay");
  if (overlay) overlay.classList.remove("open");
}

function closeNotifyOverlay(e) {
  if (e.target.id === "notify-overlay") closeNotifyModal();
}

function updateNotifyPlaceholder() {
  const method = document.querySelector('input[name="method"]:checked').value;
  const input = document.getElementById("notify-contact");
  input.placeholder = method === "email" ? "you@example.com" : "10-digit mobile number";
  input.type = method === "email" ? "email" : "tel";
}

function submitNotify(event) {
  event.preventDefault();
  const method = document.querySelector('input[name="method"]:checked').value;
  const contact = document.getElementById("notify-contact").value.trim();
  const product = PRODUCTS.find(p => p.id === notifyProductId);
  const statusEl = document.getElementById("notify-status");

  if (NOTIFY_FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
    statusEl.textContent = "Notify form isn't connected yet — add your Formspree endpoint in site.js.";
    statusEl.style.color = "#C8332B";
    return;
  }

  statusEl.textContent = "Sending...";
  statusEl.style.color = "";

  const formData = new FormData();
  formData.append("product", product ? product.name : "unknown item");
  formData.append("notify_method", method);
  formData.append("contact", contact);

  fetch(NOTIFY_FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Accept": "application/json"
      },
      body: formData,
    })
    .then(res => {
      if (res.ok) {
        statusEl.textContent = "You're on the list — we'll reach out when it's back.";
        statusEl.style.color = "#1E6FA8";
        document.getElementById("notify-contact").value = "";
      } else {
        statusEl.textContent = "Something went wrong — try again in a bit.";
        statusEl.style.color = "#C8332B";
      }
    })
    .catch(() => {
      statusEl.textContent = "Something went wrong — check your connection.";
      statusEl.style.color = "#C8332B";
    });
}

/* Homepage customer reviews grid. */
function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  if (!grid || REVIEWS.length === 0) return;

  grid.innerHTML = "";
  REVIEWS.forEach((r, i) => {
    const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-stars">${stars}</div>
      <p class="review-text">"${r.text}"</p>
      <p class="review-name">— ${r.name}</p>
      ${r.screenshot
        ? `<img class="review-thumb" src="${r.screenshot}" alt="Screenshot from ${r.name}" onclick="openReviewLightbox(${i})">`
        : ""}
    `;
    grid.appendChild(card);
  });
}

/* Review screenshot lightbox — click a thumbnail to view it full-size. */
function initReviewLightbox() {
  if (document.getElementById("review-lightbox")) return;
  const mount = document.createElement("div");
  mount.innerHTML = `
    <div id="review-lightbox" onclick="closeReviewLightbox(event)">
      <img id="review-lightbox-img" src="" alt="Review screenshot, full size">
      <button id="review-lightbox-close" onclick="closeReviewLightbox(event)">&times;</button>
    </div>
  `;
  document.body.appendChild(mount.firstElementChild);
}

function openReviewLightbox(index) {
  initReviewLightbox();
  const review = REVIEWS[index];
  if (!review || !review.screenshot) return;
  document.getElementById("review-lightbox-img").src = review.screenshot;
  document.getElementById("review-lightbox").classList.add("open");
}

function closeReviewLightbox(e) {
  if (e.target.id === "review-lightbox" || e.target.id === "review-lightbox-close") {
    document.getElementById("review-lightbox").classList.remove("open");
  }
}
/* Product image lightbox */
function initProductLightbox() {
  if (document.getElementById("product-lightbox")) return;

  const mount = document.createElement("div");

  mount.innerHTML = `
    <div id="product-lightbox" onclick="closeProductLightbox(event)">
      <button id="product-lightbox-close" onclick="closeProductLightbox(event)">&times;</button>
      <img id="product-lightbox-img" src="" alt="">
    </div>
  `;

  document.body.appendChild(mount.firstElementChild);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const lightbox = document.getElementById("product-lightbox");

      if (lightbox) {
        lightbox.classList.remove("open");
      }
    }
  });
}

function openProductLightbox(src, alt) {
  initProductLightbox();

  const lightbox = document.getElementById("product-lightbox");
  const image = document.getElementById("product-lightbox-img");

  image.src = src;
  image.alt = alt || "Product image";

  lightbox.classList.add("open");
}

function closeProductLightbox(e) {
  if (
    e.target.id === "product-lightbox" ||
    e.target.id === "product-lightbox-close"
  ) {
    document.getElementById("product-lightbox").classList.remove("open");
  }
}

function initSite(pageKey) {
  initHeader(pageKey);
  initCartDrawer();
  initNotifyModal();
  initProductLightbox();
  renderCart();
}

/* Homepage hero heading typewriter effect. Reads whatever text is
   already in the element, retypes it character by character with a
   blinking cursor. Change the heading by editing the <h2> text in
   index.html — no config needed here. */
function initTypewriter(speed = 50) {
  const el = document.getElementById("hero-heading");
  if (!el) return;
  const fullText = el.textContent.trim();
  el.textContent = "";
  el.classList.add("typewriter");

  let i = 0;

  function typeNext() {
    if (i <= fullText.length) {
      el.textContent = fullText.slice(0, i);
      i++;
      setTimeout(typeNext, speed);
    }
  }
  typeNext();
}

/* Homepage hero slideshow — rotates background photos with a fade.
   No-ops safely if HERO_IMAGES is empty. */
function initHeroSlideshow() {
  const container = document.getElementById("hero-slides");
  const hero = document.getElementById("hero");
  if (!container || !hero || HERO_IMAGES.length === 0) return;

  hero.classList.add("has-slideshow");
  HERO_IMAGES.forEach((src, i) => {
    const slide = document.createElement("div");
    slide.className = "hero-slide" + (i === 0 ? " active" : "");
    slide.style.backgroundImage = `url('${src}')`;
    container.appendChild(slide);
  });

  if (HERO_IMAGES.length < 2) return;
  let current = 0;
  setInterval(() => {
    const slides = container.querySelectorAll(".hero-slide");
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, HERO_SLIDE_INTERVAL_MS);
}

/* Homepage bestsellers — pulls any product marked bestseller: true
   from products.js, regardless of category. */
function renderBestsellers() {
  const section = document.getElementById("bestsellers-section");
  const grid = document.getElementById("bestseller-grid");
  if (!section || !grid || typeof PRODUCTS === "undefined") return;

  const featured = PRODUCTS.filter(p => p.bestseller && p.sizes && p.sizes.length > 0);
  if (featured.length === 0) {
    section.style.display = "none";
    return;
  }

  grid.innerHTML = "";
  featured.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="badge-bestseller">Bestseller</span>
      ${p.image
        ? `<img class="card-img" src="${p.image}" alt="${p.name}">`
        : `<div class="card-img placeholder-img">No image yet</div>`}
      <h3>${p.name}</h3>
      <div class="tags">${p.sizes.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="row">
        <span class="price">Rs.${p.price}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}