
"use strict";

/* IMPORTANT:
   Replace this with your WhatsApp number in international format.
   Pakistan example: 923001234567 (no + sign or spaces).
*/
const WHATSAPP_NUMBER = "923001234567";
const CURRENCY = "Rs.";
const COUPON_CODE = "GLOW10";
const COUPON_PERCENT = 10;

const products = [
  {
    id: 1,
    name: "Vitamin C Glow Serum",
    category: "serum",
    price: 2499,
    emoji: "🍊",
    description: "A brightening-inspired skincare essential."
  },
  {
    id: 2,
    name: "Gentle Daily Cleanser",
    category: "cleanser",
    price: 1599,
    emoji: "🫧",
    description: "A gentle step in your daily routine."
  },
  {
    id: 3,
    name: "Hydrating Face Moisturizer",
    category: "moisturizer",
    price: 2199,
    emoji: "🌸",
    description: "A comforting hydration essential."
  },
  {
    id: 4,
    name: "Daily SPF 50 Sunscreen",
    category: "sunscreen",
    price: 1899,
    emoji: "☀️",
    description: "Broad-spectrum sun protection example."
  },
  {
    id: 5,
    name: "Rose Lip Care Balm",
    category: "moisturizer",
    price: 899,
    emoji: "🌹",
    description: "A simple lip-care essential."
  },
  {
    id: 6,
    name: "Soft Skin Night Cream",
    category: "moisturizer",
    price: 2299,
    emoji: "🌙",
    description: "A moisturizing step for nighttime."
  },
  {
    id: 7,
    name: "Fresh Face Toner",
    category: "serum",
    price: 1399,
    emoji: "💗",
    description: "A lightweight skincare routine extra."
  },
  {
    id: 8,
    name: "Makeup Removing Cleanser",
    category: "cleanser",
    price: 1799,
    emoji: "🧴",
    description: "Helps remove makeup and daily buildup."
  }
];

const beautyCards = [
  {
    question: "What is the first step in a basic skincare routine?",
    answer: "Cleanse your face gently."
  },
  {
    question: "When should you apply sunscreen?",
    answer: "Every morning, as the final skincare step."
  },
  {
    question: "How often should you change your pillowcase?",
    answer: "About once or twice a week."
  },
  {
    question: "What should you do before trying a new product?",
    answer: "Patch test it on a small area."
  },
  {
    question: "Can you skip moisturizer on oily skin?",
    answer: "No. Choose a lightweight, suitable moisturizer."
  },
  {
    question: "What does SPF help protect against?",
    answer: "UVB rays that cause sunburn."
  },
  {
    question: "How should you remove makeup before bed?",
    answer: "Use a gentle makeup remover, then cleanse."
  },
  {
    question: "Why is drinking water important?",
    answer: "It supports normal body hydration, not a skincare cure."
  },
  {
    question: "What is a good lip-care habit?",
    answer: "Use a moisturizing lip balm with SPF during the day."
  },
  {
    question: "Should you scrub acne aggressively?",
    answer: "No. Harsh scrubbing can irritate skin."
  },
  {
    question: "What is the purpose of a cleanser?",
    answer: "To remove dirt, oil and daily buildup."
  },
  {
    question: "When do you apply moisturizer?",
    answer: "After cleansing and water-based treatments."
  },
  {
    question: "Can natural ingredients always be used safely?",
    answer: "No. Natural ingredients can also irritate or cause allergies."
  },
  {
    question: "What should you do with an irritating product?",
    answer: "Stop using it and seek advice if irritation persists."
  },
  {
    question: "How can you care for dry lips?",
    answer: "Apply a fragrance-free moisturizing balm."
  },
  {
    question: "What is a simple nighttime routine?",
    answer: "Cleanse, moisturize and use suitable treatments."
  },
  {
    question: "Why avoid sharing makeup?",
    answer: "It can spread germs and cause infections."
  },
  {
    question: "How should you introduce a new active ingredient?",
    answer: "Start slowly and follow product instructions."
  },
  {
    question: "What is a benefit of broad-spectrum sunscreen?",
    answer: "It protects against both UVA and UVB rays."
  },
  {
    question: "Does expensive skincare always work better?",
    answer: "No. Suitability and consistent use matter more."
  }
];

const state = {
  cart: [],
  discountApplied: false
};

const $ = (selector) => document.querySelector(selector);

function formatPrice(amount) {
  return `${CURRENCY} ${amount.toLocaleString("en-PK")}`;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* PRODUCT DISPLAY */

function renderProducts() {
  const search = $("#searchInput").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  $("#productGrid").innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${product.emoji}</div>
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-price">${formatPrice(product.price)}</div>
        <button class="primary-button add-to-cart" data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    </article>
  `).join("");

  $("#emptyMessage").hidden = filtered.length !== 0;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

/* SHOPPING CART */

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} added to your cart.`);
}

function changeQuantity(productId, change) {
  const item = state.cart.find((product) => product.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    state.cart = state.cart.filter((product) => product.id !== productId);
  }

  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  renderCart();
}

function calculateTotals() {
  const subtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const discount = state.discountApplied
    ? Math.round(subtotal * COUPON_PERCENT / 100)
    : 0;

  return {
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount)
  };
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  $("#cartCount").textContent = count;

  if (state.cart.length === 0) {
    $("#cartItems").innerHTML = "<p>Your bag is empty. Add something lovely!</p>";
  } else {
    $("#cartItems").innerHTML = state.cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong>${escapeHTML(item.name)}</strong>
          <p>${formatPrice(item.price)} each</p>
          <button class="remove-button" data-remove-id="${item.id}">Remove</button>
        </div>
        <div class="quantity-controls">
          <button data-quantity-id="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button data-quantity-id="${item.id}" data-change="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `).join("");
  }

  const totals = calculateTotals();
  $("#subtotal").textContent = formatPrice(totals.subtotal);
  $("#discount").textContent = formatPrice(totals.discount);
  $("#total").textContent = formatPrice(totals.total);
}

function applyCoupon() {
  const entered = $("#couponInput").value.trim().toUpperCase();

  if (!entered) {
    $("#couponMessage").textContent = "Enter a coupon code first.";
    return;
  }

  if (entered === COUPON_CODE) {
    if (state.cart.length === 0) {
      $("#couponMessage").textContent = "Add a product before applying the coupon.";
      return;
    }

    state.discountApplied = true;
    $("#couponMessage").textContent = "Success! 10% discount applied.";
    renderCart();
  } else {
    state.discountApplied = false;
    $("#couponMessage").textContent = "That coupon code is not valid.";
    renderCart();
  }
}

function openCart() {
  $("#cartOverlay").hidden = false;
  $("#closeCart").focus();
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#cartOverlay").hidden = true;
  document.body.style.overflow = "";
  $("#cartButton").focus();
}

/* WHATSAPP CHECKOUT */

function checkoutOnWhatsApp() {
  if (state.cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    showToast("Please configure the store WhatsApp number in script.js.");
    return;
  }

  const totals = calculateTotals();

  const lines = state.cart.map((item) =>
    `• ${item.name} x ${item.quantity} = ${formatPrice(item.price * item.quantity)}`
  );

  const message = [
    "Hello Glow & Bloom! I would like to place an order:",
    "",
    ...lines,
    "",
    `Subtotal: ${formatPrice(totals.subtotal)}`,
    `Discount: ${formatPrice(totals.discount)}`,
    `Estimated total before delivery: ${formatPrice(totals.total)}`,
    "",
    "Please confirm availability, delivery charges and payment details.",
    "My name:",
    "My delivery city/address:"
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* FLASHCARDS */

function renderFlashcards(cards = beautyCards) {
  $("#flashcardGrid").innerHTML = cards.map((card, index) => `
    <div
      class="flashcard"
      tabindex="0"
      role="button"
      aria-pressed="false"
      aria-label="Flashcard ${index + 1}. ${escapeHTML(card.question)}. Activate to reveal answer."
    >
      <div class="flashcard-inner">
        <div class="flashcard-front">
          <span class="flashcard-number">BEAUTY TIP ${index + 1}</span>
          <strong>${escapeHTML(card.question)}</strong>
          <span class="flashcard-hint">Tap or press Enter to reveal answer ↻</span>
        </div>
        <div class="flashcard-back">
          <span class="flashcard-number">THE ANSWER</span>
          <strong>${escapeHTML(card.answer)}</strong>
          <span class="flashcard-hint">Tap again to see the question</span>
        </div>
      </div>
    </div>
  `).join("");
}

function flipCard(card) {
  card.classList.toggle("flipped");
  card.setAttribute(
    "aria-pressed",
    card.classList.contains("flipped") ? "true" : "false"
  );
}

/* REVIEWS */

function loadReviews() {
  try {
    const reviews = JSON.parse(localStorage.getItem("gb-reviews") || "[]");
    if (!Array.isArray(reviews)) return;

    if (reviews.length) {
      $("#reviewGrid").innerHTML = reviews.map((review) => `
        <article class="review-card">
          <div class="stars" aria-label="${review.rating} out of 5 stars">
            ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
          </div>
          <p>${escapeHTML(review.text)}</p>
          <strong>${escapeHTML(review.name)}</strong>
        </article>
      `).join("");
    }
  } catch {
    $("#reviewGrid").innerHTML = "<p>Reviews could not be loaded.</p>";
  }
}

function submitReview(event) {
  event.preventDefault();

  const name = $("#reviewName").value.trim();
  const text = $("#reviewText").value.trim();
  const rating = Number($("#reviewRating").value);

  if (!name || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    showToast("Please complete all review fields.");
    return;
  }

  try {
    const reviews = JSON.parse(localStorage.getItem("gb-reviews") || "[]");
    reviews.unshift({ name, text, rating });
    localStorage.setItem("gb-reviews", JSON.stringify(reviews.slice(0, 30)));
    loadReviews();
    $("#reviewForm").reset();
    showToast("Your review was saved in this browser.");
  } catch {
    showToast("Could not save your review in this browser.");
  }
}

/* PAGE EVENTS */

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-product-id]");
  const quantityButton = event.target.closest("[data-quantity-id]");
  const removeButton = event.target.closest("[data-remove-id]");
  const flashcard = event.target.closest(".flashcard");

  if (addButton) {
    addToCart(Number(addButton.dataset.productId));
  }

  if (quantityButton) {
    changeQuantity(
      Number(quantityButton.dataset.quantityId),
      Number(quantityButton.dataset.change)
    );
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.removeId));
  }

  if (flashcard) {
    flipCard(flashcard);
  }
});

document.addEventListener("keydown", (event) => {
  const card = event.target.closest(".flashcard");

  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    flipCard(card);
  }

  if (event.key === "Escape" && !$("#cartOverlay").hidden) {
    closeCart();
  }
});

$("#searchInput").addEventListener("input", renderProducts);
$("#categoryFilter").addEventListener("change", renderProducts);

$("#cartButton").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);

$("#cartOverlay").addEventListener("click", (event) => {
  if (event.target === $("#cartOverlay")) closeCart();
});

$("#applyCoupon").addEventListener("click", applyCoupon);
$("#checkoutButton").addEventListener("click", checkoutOnWhatsApp);

$("#copyCoupon").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(COUPON_CODE);
    showToast("Coupon GLOW10 copied!");
  } catch {
    showToast("Your coupon code is GLOW10.");
  }
});

$("#shuffleCards").addEventListener("click", () => {
  const shuffled = [...beautyCards].sort(() => Math.random() - 0.5);
  renderFlashcards(shuffled);
});

$("#resetCards").addEventListener("click", () => {
  renderFlashcards();
  showToast("Flashcards reset.");
});

$("#reviewForm").addEventListener("submit", submitReview);

$("#newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = $("#newsletterEmail").value.trim();

  if (!email) return;

  $("#newsletterMessage").textContent =
    "Thanks! Newsletter signup needs an email service to become active.";
  $("#newsletterForm").reset();
});

$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const isOpen = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
});

$("#mainNav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    $("#mainNav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
  }
});

/* INITIALIZE */

$("#year").textContent = new Date().getFullYear();

renderProducts();
renderCart();
renderFlashcards();
loadReviews();
