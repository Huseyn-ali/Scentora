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

  // Category filtering and keyword search added in Commit 3.
}
