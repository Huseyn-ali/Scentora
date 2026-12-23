/* ==========================================================================
   Scentora – Premium Fragrance & Lifestyle Store
   Shared Core Script (js/main.js)
   Contains the 8-perfume English catalog, shared localStorage Cart helpers,
   mobile navigation, scroll reveals, hero parallax, and SVG image fallback.
   ========================================================================== */

const SCENTORA_CART_KEY = "scentora_cart";

const SCENTORA_PERFUMES = [
  {
    id: "amberwood-reserve",
    name: "Amberwood Reserve",
    category: "Woody",
    size: "100 ml",
    price: "$195",
    priceNum: 195,
    concentration: "Eau de Parfum",
    notes: "Roasted Cardamom • Warm Cedarwood • Golden Amber",
    character: "Warm, resinous, and tailored",
    usage: "Ideal for office wear, autumn evenings, and refined daily signature use.",
    intensity: "Balanced",
    occasions: ["Everyday", "Evening"],
    image: "images/perfume-bois-dambre.jpg",
    description: "Toasted green cardamom opens into polished cedarwood and settles into a smooth golden amber dry-down."
  },
  {
    id: "velvet-rose-mist",
    name: "Velvet Rose Mist",
    category: "Floral",
    size: "50 ml",
    price: "$165",
    priceNum: 165,
    concentration: "Eau de Parfum",
    notes: "Crushed Pink Pepper • Garden Rose • Soft Cashmere",
    character: "Silky, romantic, and airy",
    usage: "Suited for daytime elegance, intimate dinners, and close-to-skin wear.",
    intensity: "Subtle",
    occasions: ["Intimate", "Everyday"],
    image: "images/perfume-velours-de-rose.jpg",
    description: "Fresh garden rose petals brightened by crisp pink peppercorn and wrapped in soft, clean cashmere musk."
  },
  {
    id: "sunlit-citrus-bloom",
    name: "Sunlit Citrus Bloom",
    category: "Fresh",
    size: "100 ml",
    price: "$145",
    priceNum: 145,
    concentration: "Eau de Parfum",
    notes: "Sweet Bergamot • Orange Blossom • Crisp Vetiver",
    character: "Radiant, zesty, and clean",
    usage: "Built for bright mornings, smart-casual workdays, and sunny weekends.",
    intensity: "Balanced",
    occasions: ["Everyday", "Daytime"],
    image: "images/perfume-citrus-neroli-blanc.jpg",
    description: "Sparkling cold-pressed bergamot and delicate orange blossom balanced by dry, uplifting green vetiver."
  },
  {
    id: "royal-midnight-oud",
    name: "Royal Midnight Oud",
    category: "Oriental",
    size: "100 ml",
    price: "$240",
    priceNum: 240,
    concentration: "Extrait de Parfum",
    notes: "Red Saffron • Aged Agarwood • Smoked Vanilla Bean",
    character: "Opulent, bold, and magnetic",
    usage: "Crafted for formal nights, gala occasions, and cool winter evenings.",
    intensity: "Rich",
    occasions: ["Evening", "Intimate"],
    image: "images/perfume-oud-imperial.jpg",
    description: "Deep red saffron weaves through dark aged agarwood and slow-smoked vanilla for an unforgettable evening trail."
  },
  {
    id: "smoked-cedar-trail",
    name: "Smoked Cedar Trail",
    category: "Woody",
    size: "75 ml",
    price: "$185",
    priceNum: 185,
    concentration: "Eau de Parfum",
    notes: "Black Tea Leaf • Charred Birch • Dry Virginia Cedar",
    character: "Crisp, smoky, and grounded",
    usage: "Best for crisp evenings, outdoor gatherings, and cool-weather wear.",
    intensity: "Rich",
    occasions: ["Evening", "Intimate"],
    image: "images/perfume-cedre-fumee.jpg",
    description: "Aromatic roasted black tea and subtle birch smoke anchored by dry, architectural Virginia cedarwood."
  },
  {
    id: "golden-jasmine-bloom",
    name: "Golden Jasmine Bloom",
    category: "Floral",
    size: "100 ml",
    price: "$175",
    priceNum: 175,
    concentration: "Eau de Parfum",
    notes: "Honeyed Pear • Night Jasmine • Creamy Sandalwood",
    character: "Luminous, nectar-soft, and graceful",
    usage: "Wonderful for spring celebrations, warm afternoons, and dressed-up evenings.",
    intensity: "Balanced",
    occasions: ["Daytime", "Evening"],
    image: "images/perfume-jasmin-dor.jpg",
    description: "Sun-ripened pear and glowing white jasmine petals resting over a velvety, creamy sandalwood finish."
  },
  {
    id: "coastal-sea-breeze",
    name: "Coastal Sea Breeze",
    category: "Fresh",
    size: "50 ml",
    price: "$135",
    priceNum: 135,
    concentration: "Eau Fraîche",
    notes: "Mineral Sea Salt • Crushed Mint • White Driftwood",
    character: "Breezy, cool, and invigorating",
    usage: "Perfect for warm weather, travel days, and effortless everyday refreshment.",
    intensity: "Subtle",
    occasions: ["Daytime", "Everyday"],
    image: "images/perfume-brise-marine.jpg",
    description: "Crisp ocean spray and cool garden mint softened by sun-bleached coastal driftwood for pure clarity."
  },
  {
    id: "spiced-saffron-velvet",
    name: "Spiced Saffron Velvet",
    category: "Oriental",
    size: "75 ml",
    price: "$220",
    priceNum: 220,
    concentration: "Extrait de Parfum",
    notes: "Spiced Cinnamon • Amber Resin • Roasted Tonka Bean",
    character: "Velvety, spiced, and enveloping",
    usage: "Tailored for intimate nights, autumn gatherings, and cozy seasonal wear.",
    intensity: "Balanced",
    occasions: ["Intimate", "Evening"],
    image: "images/perfume-saffron-ebene.jpg",
    description: "Warm cinnamon bark melts into golden labdanum resin and sweet roasted tonka bean for lingering warmth."
  }
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollReveals();
  initHeroParallax();
  Array.from(document.images).forEach(attachImageFallback);
  initStaticAddToCartButtons();
  updateNavCartBadge();
});

/* Local SVG fallback if a product photograph fails to load */
function attachImageFallback(img) {
  if (!img) return;
  img.addEventListener("error", () => {
    if (!img.dataset.fb) {
      img.dataset.fb = "1";
      img.src = "images/perfume-hero.svg";
    }
  });
}

/* ==========================================================================
   Shared Shopping Cart Helpers (localStorage backed, cross-page)
   ========================================================================== */

function getCart() {
  try {
    const raw = localStorage.getItem(SCENTORA_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    // Keep only valid items matching the current catalogue
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.id === "string" &&
        Number(entry.qty) > 0 &&
        SCENTORA_PERFUMES.some((p) => p.id === entry.id)
    );
  } catch (err) {
    return [];
  }
}

function saveCart(cartItems) {
  try {
    localStorage.setItem(SCENTORA_CART_KEY, JSON.stringify(cartItems));
  } catch (err) {
    // Ignore storage quota errors in restricted browsing modes
  }
  updateNavCartBadge();
}

function addToCart(perfumeId, quantity = 1) {
  const product = SCENTORA_PERFUMES.find((p) => p.id === perfumeId);
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find((item) => item.id === perfumeId);
  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ id: perfumeId, qty: quantity });
  }
  saveCart(cart);
  return true;
}

function updateCartQuantity(perfumeId, delta) {
  const cart = getCart();
  const idx = cart.findIndex((item) => item.id === perfumeId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
}

function removeFromCart(perfumeId) {
  const cart = getCart().filter((item) => item.id !== perfumeId);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartTotalCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotalPrice() {
  return getCart().reduce((sum, item) => {
    const product = SCENTORA_PERFUMES.find((p) => p.id === item.id);
    return sum + (product ? product.priceNum * item.qty : 0);
  }, 0);
}

function updateNavCartBadge() {
  const totalCount = getCartTotalCount();
  document.querySelectorAll(".nav-cart-count").forEach((badge) => {
    badge.textContent = String(totalCount);
  });
}

/* Visual button feedback when adding any perfume to Cart */
function handleAddToCartButton(button, perfumeId) {
  if (!addToCart(perfumeId)) return;
  const originalText = button.dataset.origText || button.textContent;
  button.dataset.origText = originalText;
  button.textContent = "Added to Cart ✓";
  button.classList.add("is-added");
  window.setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove("is-added");
  }, 1200);
}

function initStaticAddToCartButtons() {
  document.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleAddToCartButton(btn, btn.dataset.addCart);
    });
  });
}

/* 1. Responsive Mobile Navigation Menu */
function initMobileNav() {
  const toggleBtn = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (!toggleBtn || !navMenu) return;

  function setMenuOpen(isOpen) {
    navMenu.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  toggleBtn.addEventListener("click", () => {
    setMenuOpen(!navMenu.classList.contains("open"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/* 2. Scroll-Based Section & Card Reveals via IntersectionObserver */
function initScrollReveals() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (targets.length === 0) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* 3. Subtle Clamped Pointer Micro-Parallax on Home Hero Visual */
function initHeroParallax() {
  const heroMedia = document.getElementById("heroMedia");
  if (!heroMedia || prefersReducedMotion) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const img = heroMedia.querySelector("img");
  if (!img) return;

  let rafId = null;

  heroMedia.addEventListener("mousemove", (event) => {
    const rect = heroMedia.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      img.style.setProperty("--parallax-x", `${(-relX * 8).toFixed(2)}px`);
      img.style.setProperty("--parallax-y", `${(-relY * 6).toFixed(2)}px`);
    });
  });

  heroMedia.addEventListener("mouseleave", () => {
    if (rafId) cancelAnimationFrame(rafId);
    img.style.setProperty("--parallax-x", "0px");
    img.style.setProperty("--parallax-y", "0px");
  });
}
