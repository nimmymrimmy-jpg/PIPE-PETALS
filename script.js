/**
 * Pipe Petals — Premium boutique storefront
 * Replace demo products, prices and WHATSAPP_NUMBER before launch.
 */

const WHATSAPP_NUMBER = "917330834578"; // Business WhatsApp: India country code + number

const products = [
  {
    id: 1,
    name: "The Blush Bouquet",
    category: "Bouquets",
    price: 899,
    tag: "Bestseller",
    emoji: "💐",
    tone: "#f1e1e2",
    desc: "A soft, romantic bunch for a thoughtful surprise. Hand-arranged with care.",
    bestseller: true
  },
  {
    id: 2,
    name: "Sunny Little Bloom",
    category: "Single blooms",
    price: 249,
    tag: "Little joy",
    emoji: "🌼",
    tone: "#f3ead7",
    desc: "A cheerful single bloom to brighten their day — perfect for desks and windowsills.",
    bestseller: false
  },
  {
    id: 3,
    name: "Pastel Garden Set",
    category: "Gifts",
    price: 1199,
    tag: "Gift favourite",
    emoji: "🌷",
    tone: "#e7e9df",
    desc: "A pretty gift set made for special moments, with complementary blooms and keepsake packaging.",
    bestseller: true
  },
  {
    id: 4,
    name: "Lavender Love",
    category: "Bouquets",
    price: 999,
    tag: "Made with love",
    emoji: "🪻",
    tone: "#e9e4ef",
    desc: "A dreamy pastel bouquet with a gentle touch — soft lilacs and calm energy.",
    bestseller: true
  },
  {
    id: 5,
    name: "Peach Petal",
    category: "Single blooms",
    price: 299,
    tag: "Handmade",
    emoji: "🌸",
    tone: "#f3e3da",
    desc: "A sweet little bloom for any occasion. Simple, warm, and full of heart.",
    bestseller: false
  },
  {
    id: 6,
    name: "The Celebration Box",
    category: "Gifts",
    price: 1499,
    tag: "Special",
    emoji: "🎁",
    tone: "#eee5dc",
    desc: "A keepsake-style gift for a moment worth remembering. Ideal for milestones.",
    bestseller: true
  },
  {
    id: 7,
    name: "Everlasting Daisies",
    category: "Bouquets",
    price: 1099,
    tag: "Customer pick",
    emoji: "🌻",
    tone: "#f2ead7",
    desc: "Bright, happy blooms to make someone smile. Long-lasting and full of sunshine.",
    bestseller: false
  },
  {
    id: 8,
    name: "Tiny Thank-you",
    category: "Gifts",
    price: 499,
    tag: "Just because",
    emoji: "🌹",
    tone: "#f0e1e4",
    desc: "A small gesture with a whole lot of meaning. Perfect for colleagues and friends.",
    bestseller: true
  }
];

/* ---------- State ---------- */
let cart = [];
let currentFilter = "All";
let searchQuery = "";
let modalProduct = null;
let modalQty = 1;

const money = (n) => "₹" + n.toLocaleString("en-IN");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

/* ---------- DOM refs ---------- */
const grid = document.getElementById("productGrid");
const bestsellersGrid = document.getElementById("bestsellersGrid");
const noResults = document.getElementById("noResults");
const toast = document.getElementById("toast");

/* ---------- Products render ---------- */
function productCardHTML(p, i) {
  return `
    <article class="product-card" style="animation-delay:${i * 70}ms" role="listitem" data-id="${p.id}">
      <div class="product-image" style="--tile:${p.tone}" data-view="${p.id}" role="button" tabindex="0" aria-label="View ${p.name}">
        <span class="product-tag">${p.tag}</span>
        <div class="product-placeholder">
          <span class="ph-flower" aria-hidden="true">${p.emoji}</span>
        </div>
        <button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button>
      </div>
      <div class="product-info">
        <h3 data-view="${p.id}">${p.name}</h3>
        <p>${p.desc}</p>
        <span class="price">${money(p.price)}</span>
      </div>
    </article>
  `;
}

function getFilteredProducts() {
  let list = currentFilter === "All"
    ? products
    : products.filter((p) => p.category === currentFilter);

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q)
    );
  }
  return list;
}

function renderProducts() {
  const shown = getFilteredProducts();
  if (!grid) return;

  if (shown.length === 0) {
    grid.innerHTML = "";
    if (noResults) noResults.hidden = false;
  } else {
    if (noResults) noResults.hidden = true;
    grid.innerHTML = shown.map((p, i) => productCardHTML(p, i)).join("");
  }
}

function renderBestsellers() {
  if (!bestsellersGrid) return;
  const list = products.filter((p) => p.bestseller);
  bestsellersGrid.innerHTML = list.map((p, i) => productCardHTML(p, i)).join("");
}

/* ---------- Cart ---------- */
function updateCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

  const cartCount = document.getElementById("cartCount");
  const drawerCount = document.getElementById("drawerCount");
  const subtotal = document.getElementById("subtotal");
  const wrap = document.getElementById("cartItems");

  if (cartCount) cartCount.textContent = count;
  if (drawerCount) drawerCount.textContent = `(${count})`;
  if (subtotal) subtotal.textContent = money(total);

  if (!wrap) return;

  if (!cart.length) {
    wrap.innerHTML = `<p class="empty-cart">Your bag is waiting for something lovely. ✿</p>`;
    return;
  }

  wrap.innerHTML = cart
    .map(
      (x) => `
    <div class="cart-line">
      <div class="cart-thumb" style="background:${x.tone}">${x.emoji}</div>
      <div>
        <h4>${x.name}</h4>
        <small>${money(x.price)}</small>
        <div class="cart-line-meta">
          <div class="qty-mini">
            <button type="button" data-qty-minus="${x.id}" aria-label="Decrease">−</button>
            <span>${x.qty}</span>
            <button type="button" data-qty-plus="${x.id}" aria-label="Increase">+</button>
          </div>
        </div>
      </div>
      <button class="remove-item" data-remove="${x.id}">Remove</button>
    </div>
  `
    )
    .join("");
}

function addToCart(id, qty = 1) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  const existing = cart.find((x) => x.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ ...p, qty });
  updateCart();
  showToast("Added to your bag ✿");
}

function changeQty(id, delta) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((x) => x.id !== id);
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter((x) => x.id !== id);
  updateCart();
}

function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
  document.getElementById("cartDrawer")?.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("open");
  document.getElementById("cartDrawer")?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

/* ---------- Product modal ---------- */
function openModal(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  modalProduct = p;
  modalQty = 1;

  const modal = document.getElementById("productModal");
  const media = document.getElementById("modalMedia");
  const tag = document.getElementById("modalTag");
  const title = document.getElementById("modalTitle");
  const desc = document.getElementById("modalDesc");
  const price = document.getElementById("modalPrice");
  const qtyEl = document.getElementById("modalQty");

  if (media) {
    media.style.background = p.tone;
    media.innerHTML = `<span aria-hidden="true">${p.emoji}</span>`;
  }
  if (tag) tag.textContent = p.tag;
  if (title) title.textContent = p.name;
  if (desc) desc.textContent = p.desc;
  if (price) price.textContent = money(p.price);
  if (qtyEl) qtyEl.textContent = "1";

  modal?.classList.add("open");
  modal?.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("productModal");
  modal?.classList.remove("open");
  modal?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  modalProduct = null;
  modalQty = 1;
}

/* ---------- Search ---------- */
function openSearch() {
  const overlay = document.getElementById("searchOverlay");
  overlay?.classList.add("open");
  overlay?.setAttribute("aria-hidden", "false");
  document.getElementById("searchInput")?.focus();
  document.body.style.overflow = "hidden";
}

function closeSearch() {
  const overlay = document.getElementById("searchOverlay");
  overlay?.classList.remove("open");
  overlay?.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  document.getElementById("searchResults").innerHTML = "";
}

function renderSearchResults(q) {
  const results = document.getElementById("searchResults");
  if (!results) return;

  if (!q.trim()) {
    results.innerHTML = "";
    return;
  }

  const lower = q.toLowerCase();
  const matches = products.filter(
    (p) =>
      p.name.toLowerCase().includes(lower) ||
      p.desc.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower)
  );

  if (!matches.length) {
    results.innerHTML = `<p class="search-empty">No pieces found for “${q}”</p>`;
    return;
  }

  results.innerHTML = matches
    .map(
      (p) => `
    <button type="button" class="search-result-item" data-search-id="${p.id}">
      <div class="search-result-thumb" style="background:${p.tone}">${p.emoji}</div>
      <div>
        <h4>${p.name}</h4>
        <small>${p.category} · ${money(p.price)}</small>
      </div>
    </button>
  `
    )
    .join("");
}

/* ---------- WhatsApp helpers ---------- */
function isWhatsAppConfigured() {
  return WHATSAPP_NUMBER && !WHATSAPP_NUMBER.includes("X");
}

function openWhatsApp(text) {
  if (!isWhatsAppConfigured()) {
    alert("Please add the business WhatsApp number in script.js before taking orders.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

/* ---------- Custom form ---------- */
function handleCustomForm(e) {
  e.preventDefault();
  const name = document.getElementById("cfName")?.value.trim() || "";
  const phone = document.getElementById("cfPhone")?.value.trim() || "";
  const type = document.getElementById("cfType")?.value || "";
  const occasion = document.getElementById("cfOccasion")?.value || "";
  const colours = document.getElementById("cfColours")?.value.trim() || "";
  const budget = document.getElementById("cfBudget")?.value || "";
  const details = document.getElementById("cfDetails")?.value.trim() || "";
  const ref = document.getElementById("cfRef")?.value.trim() || "";

  if (!name || !phone) {
    alert("Please enter your name and WhatsApp number so we can reach you.");
    return;
  }

  const lines = [
    `Hello Pipe Petals! I'd like to enquire about a custom order.`,
    ``,
    `Name: ${name}`,
    `WhatsApp: ${phone}`,
    type ? `Gift type: ${type}` : null,
    occasion ? `Occasion: ${occasion}` : null,
    colours ? `Preferred colours: ${colours}` : null,
    budget ? `Budget: ${budget}` : null,
    details ? `Details: ${details}` : null,
    ref ? `Reference note: ${ref}` : null,
    ``,
    `Looking forward to creating something special together.`
  ]
    .filter(Boolean)
    .join("\n");

  openWhatsApp(lines);
}

/* ---------- Floating petals ---------- */
function createPetals() {
  if (prefersReducedMotion || isTouchDevice) return;
  const container = document.getElementById("petals");
  if (!container) return;

  const symbols = ["✿", "❀", "✧", "⋆"];
  for (let i = 0; i < 12; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[i % symbols.length];
    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = 10 + Math.random() * 14 + "px";
    petal.style.animationDuration = 12 + Math.random() * 18 + "s";
    petal.style.animationDelay = Math.random() * 10 + "s";
    petal.style.opacity = 0.2 + Math.random() * 0.25;
    container.appendChild(petal);
  }
}

/* ---------- Custom cursor ---------- */
function initCursor() {
  if (prefersReducedMotion || isTouchDevice || window.innerWidth < 900) return;

  const cursor = document.getElementById("cursor");
  const trail = document.getElementById("cursorTrail");
  if (!cursor || !trail) return;

  document.body.classList.add("has-cursor", "cursor-ready");

  let mx = 0, my = 0, tx = 0, ty = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + "px";
    cursor.style.top = my + "px";
  });

  function animateTrail() {
    tx += (mx - tx) * 0.18;
    ty += (my - ty) * 0.18;
    trail.style.left = tx + "px";
    trail.style.top = ty + "px";
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  const hoverables = "a, button, .product-image, .category-card, .ig-tile, input, select, textarea, .filter, .quick-add";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverables)) trail.classList.add("hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverables)) trail.classList.remove("hover");
  });
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (prefersReducedMotion || isTouchDevice) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ---------- Header scroll ---------- */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Reveal observer ---------- */
function initReveals() {
  if (prefersReducedMotion) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ---------- Loader ---------- */
function hideLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add("hide");
    setTimeout(() => loader.remove(), 700);
  }, prefersReducedMotion ? 0 : 600);
}

/* ---------- Event wiring ---------- */
function bindEvents() {
  // Product grid: quick-add + view
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      e.stopPropagation();
      addToCart(Number(addBtn.dataset.add));
      return;
    }

    const view = e.target.closest("[data-view]");
    if (view) {
      openModal(Number(view.dataset.view));
      return;
    }

    const searchItem = e.target.closest("[data-search-id]");
    if (searchItem) {
      closeSearch();
      openModal(Number(searchItem.dataset.searchId));
      return;
    }

    // Category cards that filter
    const catCard = e.target.closest(".category-card[data-filter]");
    if (catCard) {
      const filter = catCard.dataset.filter;
      currentFilter = filter;
      document.querySelectorAll(".filter").forEach((f) => {
        f.classList.toggle("active", f.dataset.filter === filter);
      });
      searchQuery = "";
      renderProducts();
      document.getElementById("shop")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }
  });

  // Keyboard for product cards
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const view = e.target.closest("[data-view]");
      if (view) {
        e.preventDefault();
        openModal(Number(view.dataset.view));
      }
    }
    if (e.key === "Escape") {
      closeCart();
      closeModal();
      closeSearch();
      document.querySelector(".main-nav")?.classList.remove("open");
      document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
    }
  });

  // Filters
  document.getElementById("filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach((x) => x.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });

  // Cart drawer
  document.getElementById("openCart")?.addEventListener("click", openCart);
  document.getElementById("closeCart")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);

  document.getElementById("cartItems")?.addEventListener("click", (e) => {
    const remove = e.target.closest("[data-remove]");
    if (remove) {
      removeFromCart(Number(remove.dataset.remove));
      return;
    }
    const minus = e.target.closest("[data-qty-minus]");
    if (minus) {
      changeQty(Number(minus.dataset.qtyMinus), -1);
      return;
    }
    const plus = e.target.closest("[data-qty-plus]");
    if (plus) {
      changeQty(Number(plus.dataset.qtyPlus), 1);
    }
  });

  // Checkout: save an order for signed-in customers, then open WhatsApp.
  document.getElementById("checkout")?.addEventListener("click", async () => {
    if (!cart.length) {
      alert("Your bag is empty. Add something lovely first!");
      return;
    }
    const lines = cart
      .map((x) => `${x.name} × `${x.qty} — `${money(x.price * x.qty)}`)
      .join("\n");
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    let orderReference = "";
    try {
      const user = window.firebase?.apps?.length ? firebase.auth().currentUser : null;
      if (user) {
        const order = await firebase.firestore().collection("orders").add({
          customerId: user.uid,
          customerEmail: user.email || null,
          customerPhone: user.phoneNumber || null,
          items: cart.map((x) => ({ productId: x.id, name: x.name, price: x.price, quantity: x.qty })),
          subtotal: total,
          status: "Pending",
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        orderReference = `\nOrder reference: `${order.id}`;
      }
    } catch (error) {
      console.error("Could not save customer order:", error);
      alert("We couldn't save your order to your account, but you can still continue to WhatsApp.");
    }
    const msg = `Hello Pipe Petals! I'd like to place an order:\n`${lines}\nSubtotal: `${money(total)}`${orderReference}\n\nPlease confirm availability, delivery charges and payment details.`;
    openWhatsApp(msg);
  });

  // Modal
  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  document.getElementById("productModal")?.addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeModal();
  });
  document.getElementById("modalQtyMinus")?.addEventListener("click", () => {
    if (modalQty > 1) {
      modalQty--;
      document.getElementById("modalQty").textContent = modalQty;
    }
  });
  document.getElementById("modalQtyPlus")?.addEventListener("click", () => {
    modalQty++;
    document.getElementById("modalQty").textContent = modalQty;
  });
  document.getElementById("modalAdd")?.addEventListener("click", () => {
    if (modalProduct) {
      addToCart(modalProduct.id, modalQty);
      closeModal();
    }
  });

  // Search
  document.getElementById("searchToggle")?.addEventListener("click", openSearch);
  document.getElementById("searchClose")?.addEventListener("click", closeSearch);
  document.getElementById("searchOverlay")?.addEventListener("click", (e) => {
    if (e.target.id === "searchOverlay") closeSearch();
  });
  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });
  document.getElementById("searchInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const q = e.target.value.trim();
      if (q) {
        searchQuery = q;
        currentFilter = "All";
        document.querySelectorAll(".filter").forEach((f) => {
          f.classList.toggle("active", f.dataset.filter === "All");
        });
        renderProducts();
        closeSearch();
        document.getElementById("shop")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    }
  });

  // Mobile menu
  document.getElementById("menuToggle")?.addEventListener("click", (e) => {
    const nav = document.getElementById("mainNav");
    const open = nav?.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".main-nav a").forEach((a) =>
    a.addEventListener("click", () => {
      document.getElementById("mainNav")?.classList.remove("open");
      document.getElementById("menuToggle")?.setAttribute("aria-expanded", "false");
    })
  );

  // Custom form
  document.getElementById("customForm")?.addEventListener("submit", handleCustomForm);

  // Newsletter
  document.getElementById("newsletterBtn")?.addEventListener("click", () => {
    const email = document.getElementById("email");
    const msg = document.getElementById("newsletterMsg");
    if (!email || !msg) return;
    if (email.validity.valid && email.value) {
      msg.textContent = "Thanks! Newsletter signup needs an email service connected before launch.";
    } else {
      msg.textContent = "Please enter a valid email address.";
    }
  });

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- Init ---------- */
function init() {
  renderProducts();
  renderBestsellers();
  updateCart();
  bindEvents();
  initReveals();
  initHeaderScroll();
  createPetals();
  initCursor();
  initMagnetic();
  hideLoader();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
