<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Review your selected Scentora fragrances, adjust quantities, remove items, and test our demonstration checkout.">
  <title>Scentora – Shopping Cart</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
  <script>document.documentElement.classList.add("js-anim-ready");</script>
</head>
<body>
  <!-- Consistent Site Header & Navigation -->
  <header class="site-header">
    <div class="container nav-wrapper">
      <a href="index.html" class="brand-logo" aria-label="Scentora Home">
        <span class="brand-crest">S</span>
        <span class="brand-text">
          <span class="brand-name">Scentora</span>
          <span class="brand-tagline">Find Your Signature.</span>
        </span>
      </a>

      <button class="nav-toggle" id="navToggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false">
        &#9776;
      </button>

      <nav aria-label="Main Navigation">
        <ul class="nav-links" id="navMenu">
          <li><a href="index.html">Home</a></li>
          <li><a href="collections.html">Collections</a></li>
          <li><a href="finder.html">Fragrance Finder</a></li>
          <li><a href="story.html">Our Story</a></li>
          <li><a href="contact.html" class="active">Cart <span class="nav-cart-count">0</span></a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main>
    <section class="page-banner">
      <div class="container">
        <span class="eyebrow hero-stagger" style="--stagger-delay: 0ms;">Your Selection</span>
        <h1 class="hero-stagger" style="--stagger-delay: 60ms;">Shopping Cart</h1>
        <p class="hero-stagger" style="--stagger-delay: 120ms;">
          Review your chosen Scentora bottles, update quantities, or proceed through our client-side demonstration
          checkout. Your cart is saved automatically in your browser.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-layout">
        <!-- Left: Cart Items List & Empty State -->
        <div class="form-panel" data-reveal>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.4rem; flex-wrap: wrap;">
            <div>
              <h2 style="font-size: 1.8rem;">Selected Fragrances</h2>
              <p id="cartItemCount" style="color: var(--text-secondary); font-size: 0.9rem;">0 items</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm hidden" id="clearCartBtn">Clear Cart</button>
          </div>

          <!-- Dynamic Cart Rows -->
          <div id="cartItemsList" class="cart-list"></div>

          <!-- Empty Cart State -->
          <div id="emptyCartBox" class="empty-cart-state">
            <h3 style="font-size: 1.55rem; margin-bottom: 0.5rem;">Your Cart is Currently Empty</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1.35rem; max-width: 440px; margin-left: auto; margin-right: auto;">
              Explore our eight signature fragrances or use the Fragrance Finder to discover a bottle tailored to your style.
            </p>
            <div style="display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
              <a href="collections.html" class="btn btn-primary btn-sm">Explore Collections</a>
              <a href="finder.html" class="btn btn-secondary btn-sm">Try Fragrance Finder</a>
            </div>
          </div>

          <!-- Demonstration Checkout Confirmation Banner -->
          <div id="checkoutStatusBanner" class="status-banner" role="status" aria-live="polite"></div>
        </div>

        <!-- Right: Order Summary & Demonstration Checkout -->
        <aside class="info-stack" data-reveal style="--reveal-delay: 100ms;">
          <div class="info-box" id="cartSummaryBox">
            <span class="badge badge-gold" style="margin-bottom: 0.65rem;">Order Summary</span>
            <h3>Demonstration Checkout</h3>

            <div style="margin-bottom: 1.25rem;">
              <div class="summary-line">
                <span>Subtotal</span>
                <span id="cartSubtotal">$0</span>
              </div>
              <div class="summary-line">
                <span>Gift Packaging</span>
                <span>Complimentary</span>
              </div>
              <div class="summary-line summary-total">
                <span>Total</span>
                <span id="cartTotal">$0</span>
              </div>
            </div>

            <form id="demoCheckoutForm" novalidate>
              <div class="form-group">
                <label class="form-label" for="customerName">Recipient Name <span class="required-mark">*</span></label>
                <input type="text" id="customerName" name="customerName" class="form-control" placeholder="e.g. Hussain Ali Ahmad" required>
                <span class="error-text" id="customerNameError"></span>
              </div>

              <div class="form-group">
                <label class="form-label" for="customerEmail">Email Address <span class="required-mark">*</span></label>
                <input type="email" id="customerEmail" name="customerEmail" class="form-control" placeholder="e.g. name@example.com" required>
                <span class="error-text" id="customerEmailError"></span>
              </div>

              <div class="form-group">
                <label class="form-label" for="deliveryAddress">Delivery Location <span class="required-mark">*</span></label>
                <input type="text" id="deliveryAddress" name="deliveryAddress" class="form-control" placeholder="e.g. IST Islamabad" required>
                <span class="error-text" id="deliveryAddressError"></span>
              </div>

              <div class="form-group">
                <span class="form-label">Demo Payment Method</span>
                <div class="radio-group" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
                  <label class="radio-option">
                    <input type="radio" name="demoPayment" value="Demo Cash on Delivery" checked>
                    <span>Cash on Delivery</span>
                  </label>
                  <label class="radio-option">
                    <input type="radio" name="demoPayment" value="Demo Card Preview">
                    <span>Demo Card</span>
                  </label>
                </div>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%;">Place Demo Order</button>
            </form>
          </div>

          <div class="info-box">
            <span class="badge badge-charcoal" style="margin-bottom: 0.65rem;">Store Location</span>
            <h3>Scentora Studio</h3>
            <ul class="info-list">
              <li><strong>Address:</strong> IST Islamabad</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  </main>

  <!-- Consistent Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="brand-logo" style="margin-bottom: 0.75rem; color: #f7f2ea;">
            <span class="brand-crest">S</span>
            <span class="brand-text">
              <span class="brand-name">Scentora</span>
              <span class="brand-tagline" style="color: #d8b56c;">Find Your Signature.</span>
            </span>
          </a>
          <p style="color: #c7bfb3; font-size: 0.9rem; max-width: 340px;">
            Small-batch luxury fragrance store blending fine botanical oils, aged woods, and modern minimalist design.
          </p>
        </div>

        <div>
          <h4 class="footer-title">Explore</h4>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="collections.html">Collections</a></li>
            <li><a href="finder.html">Fragrance Finder</a></li>
            <li><a href="story.html">Our Story</a></li>
            <li><a href="contact.html">Cart</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-title">Project Information</h4>
          <ul class="footer-links">
            <li><span style="color: #c7bfb3;">ICT Semester Project</span></li>
            <li><span style="color: #c7bfb3;">Group 04</span></li>
            <li><span style="color: #c7bfb3;">EE 25 B</span></li>
            <li><span style="color: #c7bfb3;">Address: IST Islamabad</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 All Rights Reserved.</span>
        <span>Scentora &bull; ICT Semester Project &bull; Group 04 (EE 25 B)</span>
      </div>
    </div>
  </footer>

  <script src="js/main.js"></script>
  <script src="js/contact.js"></script>
</body>
</html>
