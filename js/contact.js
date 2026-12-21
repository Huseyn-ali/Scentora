/* ==========================================================================
   Scentora – Shopping Cart & Demo Checkout Script (js/contact.js)
   Renders items from localStorage, supports quantity updates, item removal,
   live total calculation, empty-cart state, and a demonstration checkout form.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCartPage();
});

function initCartPage() {
  const cartItemsList = document.getElementById("cartItemsList");
  const emptyCartBox = document.getElementById("emptyCartBox");
  const cartSummaryBox = document.getElementById("cartSummaryBox");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartItemCountEl = document.getElementById("cartItemCount");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutForm = document.getElementById("demoCheckoutForm");
  const checkoutStatus = document.getElementById("checkoutStatusBanner");

  if (!cartItemsList || typeof getCart !== "function") return;

  function renderCart() {
    const cart = getCart();
    cartItemsList.innerHTML = "";

    const totalItems = getCartTotalCount();
    const totalPrice = getCartTotalPrice();

    if (cartItemCountEl) {
      cartItemCountEl.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
    }
    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${totalPrice}`;
    if (cartTotalEl) cartTotalEl.textContent = `$${totalPrice}`;

    if (cart.length === 0) {
      if (emptyCartBox) emptyCartBox.classList.remove("hidden");
      if (clearCartBtn) clearCartBtn.classList.add("hidden");
      return;
    }

    if (emptyCartBox) emptyCartBox.classList.add("hidden");
    if (clearCartBtn) clearCartBtn.classList.remove("hidden");

    cart.forEach((entry) => {
      const product = SCENTORA_PERFUMES.find((p) => p.id === entry.id);
      if (!product) return;

      const row = document.createElement("article");
      row.className = "cart-item";

      const img = document.createElement("img");
      img.className = "cart-item-img";
      img.src = product.image;
      img.alt = `${product.name} bottle`;
      if (typeof attachImageFallback === "function") attachImageFallback(img);

      const info = document.createElement("div");
      info.className = "cart-item-info";

      const nameEl = document.createElement("h3");
      nameEl.className = "cart-item-title";
      nameEl.textContent = product.name;

      const metaEl = document.createElement("p");
      metaEl.className = "card-notes";
      metaEl.style.marginBottom = "0.25rem";
      metaEl.textContent = `${product.category} • ${product.size} • ${product.price} each`;

      const notesEl = document.createElement("p");
      notesEl.style.fontSize = "0.84rem";
      notesEl.style.color = "var(--text-secondary)";
      notesEl.textContent = product.notes;

      info.append(nameEl, metaEl, notesEl);

      const controls = document.createElement("div");
      controls.className = "cart-item-controls";

      const qtyStepper = document.createElement("div");
      qtyStepper.className = "qty-stepper";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", () => {
        updateCartQuantity(product.id, -1);
        renderCart();
      });

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-value";
      qtyVal.textContent = String(entry.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn";
      plusBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", () => {
        updateCartQuantity(product.id, 1);
        renderCart();
      });

      qtyStepper.append(minusBtn, qtyVal, plusBtn);

      const lineTotal = document.createElement("span");
      lineTotal.className = "price-tag";
      lineTotal.textContent = `$${product.priceNum * entry.qty}`;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "cart-remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        removeFromCart(product.id);
        renderCart();
      });

      controls.append(qtyStepper, lineTotal, removeBtn);
      row.append(img, info, controls);
      cartItemsList.appendChild(row);
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      clearCart();
      if (checkoutStatus) {
        checkoutStatus.className = "status-banner";
        checkoutStatus.textContent = "";
      }
      renderCart();
    });
  }

  // Demonstration Checkout validation (strictly client-side demo, no real payment)
  if (checkoutForm) {
    const nameInput = document.getElementById("customerName");
    const emailInput = document.getElementById("customerEmail");
    const addressInput = document.getElementById("deliveryAddress");
    const nameErr = document.getElementById("customerNameError");
    const emailErr = document.getElementById("customerEmailError");
    const addrErr = document.getElementById("deliveryAddressError");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setErr(el, errEl, msg) {
      if (errEl) errEl.textContent = msg;
      if (el) {
        el.classList.remove("is-invalid");
        if (msg) {
          void el.offsetWidth;
          el.classList.add("is-invalid");
        }
      }
    }

    [
      [nameInput, nameErr],
      [emailInput, emailErr],
      [addressInput, addrErr]
    ].forEach(([el, errEl]) => {
      if (!el) return;
      el.addEventListener("input", () => setErr(el, errEl, ""));
    });

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      setErr(nameInput, nameErr, "");
      setErr(emailInput, emailErr, "");
      setErr(addressInput, addrErr, "");

      const nameVal = nameInput ? nameInput.value.trim() : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const addrVal = addressInput ? addressInput.value.trim() : "";
      const paymentRadio = checkoutForm.querySelector('input[name="demoPayment"]:checked');

      let valid = true;
      if (nameVal.length < 2) {
        setErr(nameInput, nameErr, "Please enter your full name (at least 2 characters).");
        valid = false;
      }
      if (!emailPattern.test(emailVal)) {
        setErr(emailInput, emailErr, "Please enter a valid email address (e.g. name@example.com).");
        valid = false;
      }
      if (addrVal.length < 5) {
        setErr(addressInput, addrErr, "Please enter a delivery location (e.g. IST Islamabad).");
        valid = false;
      }

      if (!valid) {
        checkoutStatus.className = "status-banner error show";
        checkoutStatus.textContent = "Please complete the highlighted demonstration checkout fields.";
        return;
      }

      const cart = getCart();
      if (cart.length === 0) {
        checkoutStatus.className = "status-banner error show";
        checkoutStatus.textContent = "Your cart is currently empty. Add at least one fragrance before placing a demo order.";
        return;
      }

      const orderItemsCount = getCartTotalCount();
      const orderTotal = getCartTotalPrice();
      const paymentLabel = paymentRadio ? paymentRadio.value : "Demo Cash on Delivery";

      clearCart();
      renderCart();
      checkoutForm.reset();

      checkoutStatus.className = "status-banner";
      void checkoutStatus.offsetWidth;
      checkoutStatus.className = "status-banner success show";
      checkoutStatus.innerHTML = "";

      const heading = document.createElement("strong");
      heading.textContent = "Demonstration Order Confirmed (Local Preview Only)";

      const details = document.createElement("p");
      details.style.marginTop = "0.45rem";
      details.textContent =
        `Thank you, ${nameVal} (${emailVal}). Your demonstration order for ${orderItemsCount} ` +
        `${orderItemsCount === 1 ? "fragrance" : "fragrances"} ($${orderTotal} via ${paymentLabel}, ` +
        `destination: ${addrVal}) has been simulated locally. No real payment was processed and no data was transmitted.`;

      checkoutStatus.append(heading, details);
    });
  }

  renderCart();
}
