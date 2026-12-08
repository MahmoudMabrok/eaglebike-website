(function () {
  const { brand, phones, categories, products, reels } = EAGLE_BIKE;

  const categoryLabel = Object.fromEntries(
    categories.filter((c) => c.id !== "all").map((c) => [c.id, c.labelAr])
  );

  function imagePicture(base, alt) {
    return `
      <picture>
        <source srcset="assets/images/${base}.webp" type="image/webp" />
        <img src="assets/images/${base}.jpg" alt="${escapeHtml(alt)}" loading="lazy" width="580" height="700" />
      </picture>`;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function whatsappUrl(message) {
    return `https://wa.me/${phones.whatsappPrimary}?text=${encodeURIComponent(message)}`;
  }

  function renderFilters(active) {
    const el = document.getElementById("category-filters");
    el.innerHTML = categories
      .map(
        (c) => `
      <button type="button" class="filter-chip" role="tab" data-category="${c.id}" aria-selected="${c.id === active}">
        ${c.labelAr}
      </button>`
      )
      .join("");

    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      const cat = btn.dataset.category;
      el.querySelectorAll(".filter-chip").forEach((b) => {
        b.setAttribute("aria-selected", b.dataset.category === cat);
      });
      renderProducts(cat);
    });
  }

  function renderProducts(category) {
    const grid = document.getElementById("product-grid");
    const list =
      category === "all" ? products : products.filter((p) => p.category === category);

    if (!list.length) {
      grid.innerHTML = '<p class="empty-state">لا توجد منتجات في هذه الفئة حالياً.</p>';
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const waMsg = `السلام عليكم، أريد الاستفسار عن السعر والمواصفات لـ: ${p.nameAr}`;
        return `
        <article class="card" data-category="${p.category}">
          <div class="card__media">${imagePicture(p.image, p.nameAr)}</div>
          <div class="card__body">
            <span class="card__cat">${categoryLabel[p.category] || ""}</span>
            <h3 class="card__title">${escapeHtml(p.nameAr)}</h3>
            <p class="card__hint">اسأل عن السعر والمواصفات</p>
            <div class="card__actions">
              <a class="btn btn--wa" href="${whatsappUrl(waMsg)}" target="_blank" rel="noopener">اسأل عن السعر — واتساب</a>
              <a class="link-fb" href="${p.facebookPost}" target="_blank" rel="noopener">منشور فيسبوك</a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderReels() {
    const grid = document.getElementById("reel-grid");
    grid.innerHTML = reels
      .map(
        (r) => `
      <a class="reel-card" href="${r.url}" target="_blank" rel="noopener">
        <div class="reel-card__media">${imagePicture(r.image, r.titleAr)}</div>
        <div class="reel-card__body">
          <h3 class="reel-card__title">${escapeHtml(r.titleAr)}</h3>
          <p class="reel-card__sub">${escapeHtml(r.subtitleAr)} · مشاهدة الريل</p>
        </div>
      </a>`
      )
      .join("");
  }

  function renderPhones() {
    const sales = document.getElementById("phone-sales");
    const parts = document.getElementById("phone-parts");
    sales.innerHTML = phones.sales
      .map((n) => `<li>مبيعات: <a href="tel:${n}">${n}</a></li>`)
      .join("");
    parts.innerHTML = phones.spareParts
      .map((n) => `<li>قطع غيار: <a href="tel:${n}">${n}</a></li>`)
      .join("");
    document.getElementById("hours-line").textContent = brand.hours;
  }

  function bindGlobalWa() {
    const generalMsg =
      "السلام عليكم، أريد الاستفسار عن الموتوسيكلات والسكوترات المتوفرة لدى إيجل بايك.";
    const url = whatsappUrl(generalMsg);
    document.querySelectorAll("[data-wa-general], #fab-wa").forEach((a) => {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    });

    const offerMsg =
      "السلام عليكم، أريد الاستفسار عن عرض الحجز بمقدم 100,000 جنيه مع خوذة هدية.";
    const offerWa = document.querySelector("[data-offer-wa]");
    if (offerWa) {
      offerWa.href = whatsappUrl(offerMsg);
      offerWa.target = "_blank";
      offerWa.rel = "noopener";
    }
    const offerFb = document.querySelector("[data-offer-fb]");
    if (offerFb) offerFb.href = brand.offer.facebookPost;
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  renderFilters("all");
  renderProducts("all");
  renderReels();
  renderPhones();
  bindGlobalWa();
})();