(function () {
  const A = window.Amaecom;
  const O = window.AMAECOM_OFFERS;
  const root = document.getElementById("offers-page");
  if (!root) return;

  const find = (id) => O.products.find((p) => p.id === id);
  const collage = ["motorcycle", "tricycle", "electric-sewing-machine"].map(find);
  const photo = (p, eager) => A.img(p, { eager });

  const hero =
    '<section class="offers-hero"><div class="wrap"><div><h1>' + A.esc(O.page.title) + "</h1><p>" + A.esc(O.page.intro) + "</p>" +
    (O.page.validity ? '<p class="validity">' + A.esc(O.page.validity) + "</p>" : "") +
    '<div class="hero-actions"><a class="btn btn-ink" href="' + A.esc(O.application.url) + '" target="_blank" rel="noopener">' + A.esc(O.application.label) + "</a>" +
    '<a class="btn btn-ghost" href="products.html">Browse all products</a></div></div>' +
    '<div class="collage">' + collage.map((p, i) => "<div>" + photo(p, i === 0) + "</div>").join("") + "</div></div></section>";

  const items = O.products.map((p) =>
    '<article class="offer-item tone-' + p.tone + '"><div class="offer-photo">' +
    (p.discount ? '<span class="offer-tag">' + A.esc(p.discount) + "</span>" : "") + photo(p) + "</div><h3>" + A.esc(p.name) + "</h3>" +
    (p.price != null ? '<p class="tile-price">' + A.money(p.price) + "</p>" : "") +
    (p.note ? '<p class="note">' + A.esc(p.note) + "</p>" : "") +
    '<a href="contact.html?item=' + encodeURIComponent(p.name) + '#enquiry">Ask about this</a></article>').join("");

  const featured =
    '<section class="section wrap"><div class="section-head"><h2>Featured products</h2><a class="text-link" href="products.html">View the full catalogue</a></div>' +
    '<div class="grid">' + items + "</div></section>";

  const shown = O.payment.details.filter((d) => d.value);
  const bnpl =
    '<section class="bnpl" id="payment"><div class="wrap"><div><h2>' + A.esc(O.payment.heading) + "</h2><p>" + A.esc(O.payment.intro) + "</p>" +
    '<div class="hero-actions"><a class="btn" href="' + A.esc(O.application.url) + '" target="_blank" rel="noopener">' + A.esc(O.application.label) + "</a>" +
    '<button class="btn btn-ghost" type="button" data-find-store>Find a nearby store</button></div>' +
    '<p class="small-note">' + A.esc(O.application.note) + "</p></div>" +
    '<div><ol class="steps">' + O.payment.steps.map((s) => "<li><span>" + A.esc(s) + "</span></li>").join("") + "</ol>" +
    (shown.length ? '<dl class="pay-details">' + shown.map((d) => "<dt>" + A.esc(d.label) + "</dt><dd>" + A.esc(d.value) + "</dd>").join("") + "</dl>" : "") +
    (shown.length ? "" : '<p class="pay-note">' + A.esc(O.payment.fallbackNote) + "</p>") + "</div></div></section>";

  const closing =
    '<section class="wrap closing"><div><h2>' + A.esc(O.closing.heading) + "</h2><p>" + A.esc(O.closing.copy) + "</p></div>" +
    '<div class="hero-actions" style="margin:0"><a class="btn" href="contact.html#enquiry">Send an enquiry</a><a class="btn btn-ghost" href="products.html">Browse all products</a></div></section>';

  root.innerHTML = hero + featured + bnpl + closing;
})();
