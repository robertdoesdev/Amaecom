(function () {
  const A = window.Amaecom;
  const root = document.getElementById("product");
  if (!root) return;
  const p = A.productById(A.param("id"));
  if (!p) { window.location.replace("404.html"); return; }

  const cats = p.categoryIds.map(A.categoryById);
  const tone = A.toneOf(p);
  const price = A.priceText(p);
  const specs = Object.entries(p.specs);
  const status = p.availability === "in-stock" ? ["In stock", ""] : p.availability === "out-of-stock" ? ["Out of stock", " is-out"] : null;

  const title = p.name + " | Amaecom Global";
  A.setMeta(title, (p.shortDescription || p.name + " from Amaecom Global.") + " Find it at an Amaecom store near you.");
  const og = document.querySelector('meta[property="og:image"]');
  if (og) og.setAttribute("content", A.imageSrc(p));

  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, image: A.imageSrc(p), category: cats[0].name };
  if (p.brand) ld.brand = { "@type": "Brand", name: p.brand };
  if (p.price != null) ld.offers = { "@type": "Offer", priceCurrency: "NGN", price: p.price };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(ld);
  document.head.appendChild(script);

  const options = p.variants.length
    ? '<dl class="options">' + p.variants.map((v) => "<dt>" + A.esc(v.label) + "</dt><dd>" + v.options.map((o) => "<span>" + A.esc(o) + "</span>").join("") + "</dd>").join("") + "</dl>" : "";

  root.className = "tone-" + tone;
  root.innerHTML =
    '<div class="wrap"><p class="crumbs" style="margin-top:20px"><a href="index.html">Home</a> / <a href="category.html?c=' + cats[0].id + '">' + A.esc(cats[0].name) + "</a> / " + A.esc(p.name) + "</p>" +
    '<div class="pdp"><div class="gallery"><button class="zoom" type="button" id="zoom" aria-label="Zoom into the product photo">' + A.img(p, { eager: true }) + "</button></div>" +
    '<div class="pdp-info">' + (p.brand ? '<p class="brand-tag">' + A.esc(p.brand) + "</p>" : "") + "<h1>" + A.esc(p.name) + "</h1>" +
    (price ? '<p class="price-line">' + price + "</p>" : "") +
    (status ? '<p class="status' + status[1] + '">' + status[0] + "</p>" : "") +
    (p.shortDescription ? '<p class="lead">' + A.esc(p.shortDescription) + "</p>" : "") + options +
    '<div class="pdp-actions"><button class="btn" type="button" data-find-store data-product="' + p.id + '">Find at a nearby store</button>' +
    '<a class="btn btn-ghost" href="contact.html?product=' + encodeURIComponent(p.id) + '#enquiry">Product enquiry</a>' +
    '<button class="btn btn-ghost" type="button" id="share">Share</button></div>' +
    '<p class="note" id="share-note" role="status"></p>' +
    '<p class="note">Check the price and stock with the branch before you visit.</p></div></div></div>' +
    (p.description.length ? '<section class="story"><div class="wrap"><h2>About this product</h2><div class="story-copy">' + p.description.map((t) => "<p>" + A.esc(t) + "</p>").join("") + "</div></div></section>" : "") +
    (p.features.length ? '<section class="wrap features-wrap"><h2>Key features</h2><ul class="features">' + p.features.map((f) => "<li>" + A.esc(f) + "</li>").join("") + "</ul></section>" : "") +
    (specs.length ? '<section class="wrap features-wrap" style="padding-top:0"><h2>Specifications</h2><dl class="specs">' + specs.map((s) => "<dt>" + A.esc(s[0]) + "</dt><dd>" + A.esc(s[1]) + "</dd>").join("") + "</dl></section>" : "") +
    '<section class="section wrap"><div class="section-head"><h2>You may also like</h2><a class="text-link" href="category.html?c=' + cats[0].id + '">View all ' + A.esc(cats[0].name.toLowerCase()) + '</a></div><div class="shelf">' + p.related.map(A.productById).filter(Boolean).map(A.tile).join("") + "</div></section>";

  const zoom = document.getElementById("zoom");
  const zoomImg = zoom.querySelector("img");
  zoom.addEventListener("click", () => {
    const on = zoom.classList.toggle("is-zoomed");
    zoom.setAttribute("aria-label", on ? "Zoom out" : "Zoom into the product photo");
  });
  zoom.addEventListener("pointermove", (e) => {
    const r = zoom.getBoundingClientRect();
    zoomImg.style.transformOrigin = ((e.clientX - r.left) / r.width) * 100 + "% " + ((e.clientY - r.top) / r.height) * 100 + "%";
  });

  const note = document.getElementById("share-note");
  document.getElementById("share").addEventListener("click", async () => {
    const data = { title: p.name, text: p.name + " at Amaecom Global", url: window.location.href };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(data.url);
      note.textContent = "Link copied to your clipboard.";
    } catch (e) {
      if (e.name !== "AbortError") note.textContent = "Copy this address to share: " + data.url;
    }
  });
})();
