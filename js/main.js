/* ==========================================================================
   Aureka Beauty — Shared UI, Navigation, Filters, Modals & WhatsApp Helper
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky Header Shadow & Back-to-Top ---------- */
  const header = document.querySelector(".site-header");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", y > 16);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", y > 360);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }

  /* ---------- Mobile Menu Toggle ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  function closeMobileMenu() {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  let revealObserver = null;
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
  }

  function observeReveals(scope) {
    const items = (scope || document).querySelectorAll("[data-reveal]");
    if (items.length === 0) return;
    if (!revealObserver) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    items.forEach((el) => {
      if (!el.classList.contains("is-revealed")) {
        revealObserver.observe(el);
      }
    });
  }

  observeReveals(document);

  /* ---------- Product Card Builder ---------- */
  function getProductWhatsAppHref(product) {
    const enquiryText = product.showPrice
      ? `Hello Aureka Beauty, I would like to enquire / order ${product.name} (${product.size}, ${product.price}). Please share availability and delivery details.`
      : `Hello Aureka Beauty, I would like to enquire about the price and availability of ${product.name} (${product.size}).`;
    return buildWhatsAppUrl(enquiryText);
  }

  function createProductCard(product, index = 0) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("data-category", product.category);
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);

    const priceMarkup = product.showPrice
      ? `<p class="product-card__price">${product.price}</p>`
      : `<p class="product-card__price product-card__price--enquire">Enquire on WhatsApp for Price</p>`;

    const waLabel = product.showPrice ? "Order on WhatsApp" : "Enquire for Price";

    card.innerHTML = `
      <div class="product-card__media">
        <img src="${product.image}" alt="${product.alt}" width="400" height="450" loading="lazy">
        <span class="product-card__badge">${product.categoryLabel}</span>
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <h3 class="product-card__title">${product.name}</h3>
          <span class="product-card__size">${product.size}</span>
        </div>
        ${priceMarkup}
        <p class="product-card__desc">${product.shortDesc}</p>
        <p class="product-card__ingredients"><strong>Key Ingredients:</strong> ${product.ingredients}</p>
        <div class="product-card__actions">
          <a class="btn btn--primary btn--sm" href="${getProductWhatsAppHref(product)}" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            ${waLabel}
          </a>
          <button type="button" class="btn btn--outline btn--sm js-open-product" data-product-id="${product.id}">
            Details
          </button>
        </div>
      </div>
    `;
    return card;
  }

  /* ---------- Render Home Featured Products ---------- */
  const featuredContainer = document.getElementById("featured-products-grid");
  if (featuredContainer && typeof AUREKA_PRODUCTS !== "undefined") {
    const featured = AUREKA_PRODUCTS.filter((p) => p.featured).slice(0, 3);
    featured.forEach((product, idx) => {
      featuredContainer.appendChild(createProductCard(product, idx));
    });
    observeReveals(featuredContainer);
  }

  /* ---------- Render Full Catalog & Filters (products.html) ---------- */
  const catalogGrid = document.getElementById("catalog-grid");
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const resultsCount = document.getElementById("results-count");

  function renderCatalog(filterKey, animateSwitch = false) {
    if (!catalogGrid || typeof AUREKA_PRODUCTS === "undefined") return;

    const filtered =
      filterKey === "all"
        ? AUREKA_PRODUCTS
        : AUREKA_PRODUCTS.filter((p) => p.category === filterKey);

    const populate = () => {
      catalogGrid.innerHTML = "";
      filtered.forEach((product, idx) => {
        const card = createProductCard(product, idx);
        if (animateSwitch) {
          card.classList.add("is-revealed");
        }
        catalogGrid.appendChild(card);
      });

      if (!animateSwitch) {
        observeReveals(catalogGrid);
      }

      if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} of ${AUREKA_PRODUCTS.length} products`;
      }

      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === filterKey));
      });
    };

    if (animateSwitch && !prefersReducedMotion) {
      catalogGrid.classList.add("is-switching");
      window.setTimeout(() => {
        populate();
        catalogGrid.classList.remove("is-switching");
      }, 140);
    } else {
      populate();
    }
  }

  if (catalogGrid && typeof AUREKA_PRODUCTS !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    const validCategories = ["all", "hair", "skin", "body"];
    const startFilter = validCategories.includes(initialCategory) ? initialCategory : "all";

    renderCatalog(startFilter, false);

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.filter || "all";
        if (btn.getAttribute("aria-pressed") === "true") return;
        renderCatalog(key, true);
      });
    });
  }

  /* ---------- Accessible Product Detail Modal ---------- */
  const productModal = document.getElementById("product-modal");
  const productModalBody = document.getElementById("product-modal-body");
  const productModalClose = document.getElementById("product-modal-close");
  let lastFocusedTrigger = null;

  function openProductModal(productId, triggerEl) {
    if (!productModal || !productModalBody || typeof AUREKA_PRODUCTS === "undefined") return;
    const product = AUREKA_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    const priceDisplay = product.showPrice
      ? `<span class="modal-product-info__price">${product.price}</span>`
      : `<span class="product-card__price product-card__price--enquire">Enquire on WhatsApp for Price</span>`;

    const ctaLabel = product.showPrice
      ? "Order / Enquire on WhatsApp"
      : "Enquire on WhatsApp for Price";

    productModalBody.innerHTML = `
      <div class="modal-product-grid">
        <div class="modal-product-grid__img">
          <img src="${product.image}" alt="${product.alt}">
        </div>
        <div class="modal-product-info">
          <span class="eyebrow">${product.categoryLabel}</span>
          <h2 id="modal-product-title">${product.name}</h2>
          <p style="color: var(--color-ink-soft); margin-bottom: 0.75rem;">${product.subtitle}</p>
          <div class="modal-product-info__price-row">
            ${priceDisplay}
            <span class="modal-product-info__size">Pack Size: ${product.size}</span>
          </div>
          <p style="color: var(--color-ink-muted);">${product.fullDesc}</p>

          <div class="modal-detail-block">
            <h3>Ingredients</h3>
            <p>${product.ingredients}</p>
          </div>

          <div class="modal-detail-block">
            <h3>Usage Guidance</h3>
            <p>${product.usage}</p>
          </div>

          <div class="modal-product-info__cta">
            <a class="btn btn--primary btn--full" href="${getProductWhatsAppHref(product)}" target="_blank" rel="noopener noreferrer">
              ${ctaLabel}
            </a>
          </div>
        </div>
      </div>
    `;

    productModal.classList.add("is-open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (productModalClose) productModalClose.focus();
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove("is-open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".js-open-product");
    if (trigger) {
      openProductModal(trigger.dataset.productId, trigger);
    }
  });

  if (productModalClose) {
    productModalClose.addEventListener("click", closeProductModal);
  }

  if (productModal) {
    productModal.addEventListener("click", (event) => {
      if (event.target === productModal) {
        closeProductModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && productModal && productModal.classList.contains("is-open")) {
      closeProductModal();
    }
  });

  /* ---------- Contact Page Quick WhatsApp Enquiry Form ---------- */
  const waForm = document.getElementById("wa-enquiry-form");
  const waProductSelect = document.getElementById("enquiry-product");

  if (waProductSelect && typeof AUREKA_PRODUCTS !== "undefined") {
    AUREKA_PRODUCTS.forEach((product) => {
      const option = document.createElement("option");
      const labelSuffix = product.showPrice ? `${product.size} — ${product.price}` : `${product.size} — Price on Enquiry`;
      option.value = `${product.name} (${labelSuffix})`;
      option.textContent = `${product.name} (${labelSuffix})`;
      waProductSelect.appendChild(option);
    });
  }

  if (waForm) {
    waForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (document.getElementById("enquiry-name")?.value || "").trim();
      const city = (document.getElementById("enquiry-city")?.value || "").trim();
      const product = (document.getElementById("enquiry-product")?.value || "General Enquiry").trim();
      const notes = (document.getElementById("enquiry-message")?.value || "").trim();

      const lines = [
        "Hello Aureka Beauty, I would like to make an enquiry.",
        name ? `Name: ${name}` : "",
        city ? `City / State: ${city}` : "",
        `Product: ${product}`,
        notes ? `Message: ${notes}` : ""
      ].filter(Boolean);

      window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }
})();
