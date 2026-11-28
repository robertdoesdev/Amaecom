(function () {
  const A = window.Amaecom;
  const page = document.body.dataset.page;

  function header() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const links = [
      ["products.html", "Products", page === "products"],
      ["categories.html", "Categories", page === "categories" || page === "category"],
      ["contact.html", "Contact", page === "contact"]
    ];

    host.innerHTML =
      '<header class="site-header"><div class="wrap header-top">' +
      '<a class="brand" href="index.html" aria-label="Amaecom Global home"><img src="assets/brand/logo.png" alt="" width="44" height="44">' +
      '<span class="brand-name">Amaecom<span class="brand-line">Enhancing lives with passion</span></span></a>' +
      '<nav class="main-nav" aria-label="Main"><ul>' +
      links.map((l) => '<li><a href="' + l[0] + '"' + (l[2] ? ' aria-current="page"' : "") + ">" + l[1] + "</a></li>").join("") +
      "</ul></nav></div>" +
      '<div class="header-tools-bar"><div class="wrap header-tools">' +
      '<button class="location-chip" type="button" id="location-chip" aria-haspopup="dialog"><small>Shopping in:</small><strong></strong></button>' +
      '<div class="search" role="search"><form action="products.html" method="get">' +
      '<label class="visually-hidden" for="site-search">Search products</label>' +
      '<input id="site-search" name="q" type="search" autocomplete="off" placeholder="Search products" role="combobox" aria-expanded="false" aria-controls="suggest-list" aria-autocomplete="list">' +
      '<button type="submit">Search</button></form><div class="suggest" id="suggest-list" role="listbox" hidden></div></div>' +
      "</div></div></header>";

    const chip = document.getElementById("location-chip");
    const paint = () => { chip.querySelector("strong").textContent = A.location.label(); };
    paint();
    A.location.onChange(paint);
    chip.addEventListener("click", () => A.location.openPicker(false));
  }

  function footer() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    const c = A.contact;
    host.innerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="footer-grid">' +
      '<div><a class="brand" href="index.html"><img src="assets/brand/logo.png" alt="" width="44" height="44"><span class="brand-name">Amaecom Global</span></a>' +
      '<p class="footer-note">Enhancing lives with passion.</p></div>' +
      '<div><h3>Shop</h3><ul><li><a href="products.html">All products</a></li><li><a href="categories.html">Categories</a></li><li><a href="special-offers.html">Special offers</a></li>' +
      A.categories.slice(0, 4).map((x) => '<li><a href="category.html?c=' + x.id + '">' + A.esc(x.name) + "</a></li>").join("") + "</ul></div>" +
      '<div><h3>Stores</h3><ul><li><button class="link-button" type="button" data-find-store style="color:inherit">Find a nearby store</button></li>' +
      '<li><button class="link-button" type="button" id="footer-state" style="color:inherit">Change your state</button></li></ul></div>' +
      '<div><h3>Contact</h3><ul><li><a href="' + A.telHref(c.phone) + '">' + c.phone + '</a></li><li><a href="mailto:' + c.email + '">' + c.email + "</a></li>" +
      '<li><a href="contact.html">Send a message</a></li>' +
      '<li><a href="' + c.facebook + '" target="_blank" rel="noopener">Facebook</a></li>' +
      '<li><a href="' + c.instagram + '" target="_blank" rel="noopener">Instagram</a></li>' +
      '<li><a href="' + c.youtube + '" target="_blank" rel="noopener">YouTube</a></li></ul></div>' +
      '</div><div class="footer-base">Copyright ' + new Date().getFullYear() + " Amaecom Global.</div></div></footer>";
    document.getElementById("footer-state").addEventListener("click", () => A.location.openPicker(false));
  }

  header();
  footer();
})();
