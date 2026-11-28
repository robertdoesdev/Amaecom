(function () {
  const A = (window.Amaecom = {});
  A.products = window.AMAECOM_PRODUCTS;
  A.categories = window.AMAECOM_CATEGORIES;
  A.states = window.AMAECOM_STATES;
  A.contact = {
    phone: "08105086444",
    email: "info@amaecomglobal.com",
    hours: "Monday to Friday, 8am to 5pm",
    facebook: "https://web.facebook.com/amaecomgloballtd",
    instagram: "https://www.instagram.com/amaecomglobal/",
    youtube: "https://www.youtube.com/channel/UCkY_IS3IcAjw2MYaqNAo_2w"
  };

  A.productById = (id) => A.products.find((p) => p.id === id);
  A.categoryById = (id) => A.categories.find((c) => c.id === id);
  A.stateById = (id) => A.states.find((s) => s.id === id);
  A.productsIn = (catId) => A.products.filter((p) => p.categoryIds.includes(catId));
  A.primaryCategory = (p) => A.categoryById(p.categoryIds[0]);
  A.toneOf = (p) => A.primaryCategory(p).tone;

  A.esc = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  A.param = (name) => new URLSearchParams(window.location.search).get(name);

  A.store = {
    get(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
  };

  A.money = (n) => "\u20a6" + n.toLocaleString("en-NG");
  A.priceText = (p) => {
    if (p.price == null) return "";
    return p.priceMax ? A.money(p.price) + " to " + A.money(p.priceMax) : A.money(p.price);
  };
  A.sortPrice = (p, high) => (p.price == null ? null : high ? p.priceMax || p.price : p.price);

  A.imageSrc = (p, kind) => window.AMAECOM_UPLOADS + (kind === "thumb" ? p.thumb : p.image);
  A.img = (p, opts = {}) => {
    const cls = /\.png$/i.test(p.image) ? "is-cutout" : "is-photo";
    const loading = opts.eager ? "eager" : "lazy";
    return '<img class="' + cls + '" src="' + A.imageSrc(p) + '" data-thumb="' + A.imageSrc(p, "thumb") +
      '" alt="' + A.esc(opts.alt === undefined ? p.name : opts.alt) + '" loading="' + loading + '" decoding="async">';
  };

  document.addEventListener("error", (event) => {
    const img = event.target;
    if (img.tagName === "IMG" && img.dataset.thumb && !img.dataset.fallback) {
      img.dataset.fallback = "1";
      img.src = img.dataset.thumb;
    }
  }, true);

  A.tile = (p) => {
    const cat = A.primaryCategory(p);
    const meta = [p.brand, cat.name].filter(Boolean).join(", ");
    let flag = "";
    if (p.availability === "out-of-stock") flag = '<span class="tile-flag is-out">Out of stock</span>';
    else if (p.bestSeller) flag = '<span class="tile-flag">Best seller</span>';
    const price = A.priceText(p);
    return '<a class="tile tone-' + A.toneOf(p) + '" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="tile-photo">' + flag + A.img(p) + "</div>" +
      '<div class="tile-body"><p class="tile-meta">' + A.esc(meta) + "</p>" +
      '<h3 class="tile-name">' + A.esc(p.name) + "</h3>" +
      (price ? '<p class="tile-price">' + price + "</p>" : "") + "</div></a>";
  };

  A.setMeta = (title, description) => {
    document.title = title;
    const set = (selector, value) => { const el = document.querySelector(selector); if (el) el.setAttribute("content", value); };
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', description);
  };

  A.telHref = (phone) => "tel:+234" + phone.replace(/^0/, "");
  A.mapsDirections = (address) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address);
  A.mapsEmbed = (address) => "https://maps.google.com/maps?q=" + encodeURIComponent(address) + "&output=embed";

  A.shelfControls = (shelf, host) => {
    host.innerHTML =
      '<button class="round-btn" type="button" aria-label="Scroll back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="round-btn" type="button" aria-label="Scroll forward"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
    const [back, forward] = host.querySelectorAll("button");
    back.addEventListener("click", () => shelf.scrollBy({ left: -shelf.clientWidth * 0.8, behavior: "smooth" }));
    forward.addEventListener("click", () => shelf.scrollBy({ left: shelf.clientWidth * 0.8, behavior: "smooth" }));
  };
})();
