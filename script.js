// ZEKE Stretch México — site interactions
// 1. Reveal-on-scroll animations
// 2. Per-card color swatch selection (updates label + placeholder image tag)

document.addEventListener("DOMContentLoaded", () => {
  initRevealOnScroll();
  initColorSelectors();
});

function initRevealOnScroll() {
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initColorSelectors() {
  const cards = document.querySelectorAll(".product-card");

  cards.forEach((card) => {
    const swatches = card.querySelectorAll(".color-swatch");
    const currentNameEl = card.querySelector(".color-current-name");
    const placeholderImg = card.querySelector(".product-placeholder-img");
    const suitType = card.dataset.suit;

    swatches.forEach((swatch) => {
      swatch.addEventListener("click", () => {
        swatches.forEach((s) => s.classList.remove("is-active"));
        swatch.classList.add("is-active");

        const colorName = swatch.dataset.colorName;
        const colorIndex = swatch.dataset.colorIndex;

        if (currentNameEl) currentNameEl.textContent = colorName;

        // PLACEHOLDER: once real photos exist, swap this text block for
        // an <img src="assets/suits/{suitType}/{colorIndex}.jpg"> update.
        if (placeholderImg) {
          placeholderImg.dataset.colorIndex = colorIndex;
          const label = placeholderImg.querySelector("span");
          if (label) {
            label.innerHTML = `Foto traje<br>${suitLabel(suitType)} — ${colorName}`;
          }
        }
      });
    });
  });
}

function suitLabel(suitType) {
  const labels = {
    "normal": "Normal",
    "normal-parche": "Normal c/ Bolsa de Parche",
    "cruzado": "Cruzado",
    "cruzado-parche": "Cruzado c/ Bolsa de Parche",
  };
  return labels[suitType] || suitType;
}
