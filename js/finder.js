/* ==========================================================================
   Scentora – Interactive Fragrance Finder Script (js/finder.js)
   Scores all 8 perfumes deterministically against customer preferences and
   displays EXACTLY ONE tailored fragrance recommendation with Add to Cart.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFragranceFinder();
});

function initFragranceFinder() {
  const form = document.getElementById("finderForm");
  const resultContainer = document.getElementById("finderResult");
  const intensitySelect = document.getElementById("intensitySelect");

  if (!form || !resultContainer || typeof SCENTORA_PERFUMES === "undefined") return;

  const occasionLabels = {
    Everyday: "Everyday & Office",
    Evening: "Evening & Formal",
    Daytime: "Warm Weather & Travel",
    Intimate: "Intimate & Cool Seasons"
  };

  const intensityRank = { Subtle: 0, Balanced: 1, Rich: 2 };

  function scorePerfume(perfume, chosenFamily, chosenOccasion, chosenIntensity) {
    let score = 0;

    // 1. Fragrance family match carries highest priority (+10)
    if (perfume.category === chosenFamily) {
      score += 10;
    }

    // 2. Occasion match (+5 for primary occasion, +3 for secondary occasion)
    if (perfume.occasions[0] === chosenOccasion) {
      score += 5;
    } else if (perfume.occasions.includes(chosenOccasion)) {
      score += 3;
    }

    // 3. Projection / intensity match (+4 exact, +1 adjacent)
    const dist = Math.abs((intensityRank[perfume.intensity] ?? 1) - (intensityRank[chosenIntensity] ?? 1));
    if (dist === 0) {
      score += 4;
    } else if (dist === 1) {
      score += 1;
    }

    return score;
  }

  function buildMatchReason(perfume, chosenFamily, chosenOccasion, chosenIntensity) {
    const reasons = [];

    if (perfume.category === chosenFamily) {
      reasons.push(`it belongs directly to your chosen ${chosenFamily} family (${perfume.character.toLowerCase()})`);
    } else {
      reasons.push(`it offers the closest character to your selections`);
    }

    if (perfume.occasions.includes(chosenOccasion)) {
      reasons.push(`it is composed specifically for ${occasionLabels[chosenOccasion].toLowerCase()}`);
    } else {
      reasons.push(`it transitions smoothly into ${occasionLabels[chosenOccasion].toLowerCase()} wear`);
    }

    if (perfume.intensity === chosenIntensity) {
      reasons.push(`its ${perfume.intensity.toLowerCase()} projection matches your preferred trail`);
    } else {
      reasons.push(`its ${perfume.intensity.toLowerCase()} trail is the closest available match to your ${chosenIntensity.toLowerCase()} preference`);
    }

    return `Recommended because ${reasons[0]}, ${reasons[1]}, and ${reasons[2]}.`;
  }

  function getRecommendation() {
    const familyRadio = form.querySelector('input[name="family"]:checked');
    const occasionRadio = form.querySelector('input[name="occasion"]:checked');

    const chosenFamily = familyRadio ? familyRadio.value : "Woody";
    const chosenOccasion = occasionRadio ? occasionRadio.value : "Everyday";
    const chosenIntensity = intensitySelect ? intensitySelect.value : "Balanced";

    // Rank entire catalogue logically and pick the single highest-scoring perfume
    const ranked = SCENTORA_PERFUMES.map((perfume, idx) => ({
      perfume,
      idx,
      score: scorePerfume(perfume, chosenFamily, chosenOccasion, chosenIntensity)
    }));

    ranked.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx));
    const bestMatch = ranked[0].perfume;

    // Render single recommendation card safely using DOM methods
    resultContainer.innerHTML = "";
    resultContainer.classList.remove("finder-result-card");
    void resultContainer.offsetWidth;
    resultContainer.classList.add("finder-result-card");

    const eyebrow = document.createElement("span");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "Your Signature Recommendation";

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "finder-single-media";
    const img = document.createElement("img");
    img.src = bestMatch.image;
    img.alt = `${bestMatch.name} ${bestMatch.category} perfume bottle`;
    img.loading = "lazy";
    if (typeof attachImageFallback === "function") attachImageFallback(img);
    mediaWrap.appendChild(img);

    const metaRow = document.createElement("div");
    metaRow.className = "card-meta";
    metaRow.style.marginTop = "1rem";
    const catBadge = document.createElement("span");
    catBadge.className = "badge badge-gold";
    catBadge.textContent = `${bestMatch.category} • ${bestMatch.concentration}`;
    const sizeLabel = document.createElement("span");
    sizeLabel.textContent = bestMatch.size;
    metaRow.append(catBadge, sizeLabel);

    const heading = document.createElement("h2");
    heading.style.fontSize = "2rem";
    heading.style.marginBottom = "0.35rem";
    heading.textContent = bestMatch.name;

    const notes = document.createElement("p");
    notes.className = "card-notes";
    notes.textContent = bestMatch.notes;

    const desc = document.createElement("p");
    desc.style.color = "var(--text-secondary)";
    desc.style.marginBottom = "0.85rem";
    desc.textContent = bestMatch.description;

    const reasonBox = document.createElement("p");
    reasonBox.className = "finder-reason";
    reasonBox.textContent = buildMatchReason(bestMatch, chosenFamily, chosenOccasion, chosenIntensity);

    const actionFooter = document.createElement("div");
    actionFooter.className = "card-footer";
    actionFooter.style.marginTop = "1.25rem";

    const price = document.createElement("span");
    price.className = "price-tag";
    price.textContent = bestMatch.price;

    const btnGroup = document.createElement("div");
    btnGroup.style.display = "flex";
    btnGroup.style.gap = "0.6rem";
    btnGroup.style.flexWrap = "wrap";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm";
    addBtn.id = "finderAddToCartBtn";
    addBtn.textContent = "Add to Cart";
    addBtn.addEventListener("click", () => {
      if (typeof handleAddToCartButton === "function") {
        handleAddToCartButton(addBtn, bestMatch.id);
      }
    });

    const viewCartLink = document.createElement("a");
    viewCartLink.className = "btn btn-secondary btn-sm";
    viewCartLink.href = "contact.html";
    viewCartLink.textContent = "View Cart";

    btnGroup.append(addBtn, viewCartLink);
    actionFooter.append(price, btnGroup);

    resultContainer.append(eyebrow, mediaWrap, metaRow, heading, notes, desc, reasonBox, actionFooter);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    getRecommendation();
  });

  form.addEventListener("change", getRecommendation);
  getRecommendation();
}
