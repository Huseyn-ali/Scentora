/* ==========================================================================
   Scentora – Collections Page Script (js/collections.js)
   Renders all 8 English perfume cards with Add to Cart buttons and filters
   both the cards and the structured HTML product table.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCollectionsPage();
});

function initCollectionsPage() {
  const perfumesGrid = document.getElementById("perfumesGrid");
  const filterGroup = document.getElementById("categoryFilters");
  const searchInput = document.getElementById("perfumeSearch");
  const tableBody = document.getElementById("perfumeTableBody");
  const countLabel = document.getElementById("perfumeCount");
  const emptyMessage = document.getElementById("noPerfumesMsg");

  if (!perfumesGrid || typeof SCENTORA_PERFUMES === "undefined") return;

  // Render perfume cards dynamically from shared SCENTORA_PERFUMES array
  perfumesGrid.innerHTML = "";
  SCENTORA_PERFUMES.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card perfume-card";
    card.dataset.category = item.category;
    card.dataset.keywords =
      `${item.name} ${item.category} ${item.notes} ${item.character} ${item.concentration}`.toLowerCase();
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--reveal-delay", `${(index % 3) * 75}ms`);

    const media = document.createElement("div");
    media.className = "card-media";
    const img = document.createElement("img");
    img.className = "card-image";
    img.src = item.image;
    img.alt = `${item.name} ${item.category} perfume bottle`;
    img.loading = "lazy";
    if (typeof attachImageFallback === "function") attachImageFallback(img);
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "card-body";

    const meta = document.createElement("div");
    meta.className = "card-meta";
    const catBadge = document.createElement("span");
    catBadge.className = "badge badge-gold";
    catBadge.textContent = item.category;
    const sizeText = document.createElement("span");
    sizeText.textContent = item.size;
    meta.append(catBadge, sizeText);

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = item.name;

    const notes = document.createElement("p");
    notes.className = "card-notes";
    notes.textContent = item.notes;

    const desc = document.createElement("p");
    desc.className = "card-text";
    desc.textContent = `${item.description} ${item.usage}`;

    const footer = document.createElement("div");
    footer.className = "card-footer";
    const price = document.createElement("span");
    price.className = "price-tag";
    price.textContent = item.price;

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm";
    addBtn.textContent = "Add to Cart";
    addBtn.addEventListener("click", () => {
      if (typeof handleAddToCartButton === "function") {
        handleAddToCartButton(addBtn, item.id);
      }
    });

    footer.append(price, addBtn);
    body.append(meta, title, notes, desc, footer);
    card.append(media, body);
    perfumesGrid.appendChild(card);
  });

  if (typeof initScrollReveals === "function") {
    initScrollReveals();
  }

  let activeCategory = "all";

  function applyFilters(animate = false) {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const cards = perfumesGrid.querySelectorAll(".perfume-card");
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCat = activeCategory === "all" || card.dataset.category === activeCategory;
      const matchesQuery = query === "" || card.dataset.keywords.includes(query);

      if (matchesCat && matchesQuery) {
        card.classList.remove("hidden");
        card.classList.add("is-visible");
        if (animate && !prefersReducedMotion) {
          card.classList.remove("is-filtering");
          void card.offsetWidth;
          card.classList.add("is-filtering");
        }
        visibleCount += 1;
      } else {
        card.classList.add("hidden");
      }
    });

    // Synchronize the structured HTML table with active category & search filters
    if (tableBody) {
      const rows = tableBody.querySelectorAll("tr");
      rows.forEach((row) => {
        const rowCat = row.dataset.category || "";
        const rowText = row.textContent.toLowerCase();
        const matchesCat = activeCategory === "all" || rowCat === activeCategory;
        const matchesQuery = query === "" || rowText.includes(query);
        row.classList.toggle("hidden", !(matchesCat && matchesQuery));
      });
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${visibleCount} of ${cards.length} fragrances`;
    }
    if (emptyMessage) {
      emptyMessage.classList.toggle("hidden", visibleCount > 0);
    }
  }

  if (filterGroup) {
    filterGroup.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;

      filterGroup.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category || "all";
      applyFilters(true);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => applyFilters(false));
  }
}
