(function () {
  const A = window.Amaecom;

  A.categoryTile = (c, opts) => {
    const showCount = !(opts && opts.count === false);
    const hero = A.productById(c.heroProduct);
    const n = A.productsIn(c.id).length;
    return '<a class="cat tone-' + c.tone + '" href="category.html?c=' + c.id + '"><h3>' + A.esc(c.name) + "</h3>" +
      (showCount ? "<small>" + n + (n === 1 ? " product" : " products") + "</small>" : "") + A.img(hero, { alt: "" }) + "</a>";
  };

  const overview = document.getElementById("category-mosaic");
  if (overview && document.body.dataset.page === "categories") overview.innerHTML = A.categories.map((c) => A.categoryTile(c)).join("");

  if (document.body.dataset.page !== "category") return;
  const cat = A.categoryById(A.param("c"));
  if (!cat) { window.location.replace("404.html"); return; }

  const hero = A.productById(cat.heroProduct);
  const n = A.productsIn(cat.id).length;
  A.setMeta(cat.name + " | Amaecom Global", cat.blurb + " Browse " + n + " Amaecom products and find a store near you.");
  document.getElementById("cat-banner").className = "cat-banner tone-" + cat.tone;
  document.getElementById("cat-banner").innerHTML =
    '<div class="wrap"><div><p class="crumbs"><a href="index.html">Home</a> / <a href="categories.html">Categories</a> / ' + A.esc(cat.name) + "</p>" +
    "<h1>" + A.esc(cat.name) + "</h1><p>" + A.esc(cat.blurb) + "</p></div>" + A.img(hero, { alt: "", eager: true }) + "</div>";

  A.listing(document.getElementById("listing"), { categoryId: cat.id });

  const others = A.categories.filter((c) => c.id !== cat.id);
  document.getElementById("related-cats").innerHTML = others.map((c) =>
    '<a class="chip" href="category.html?c=' + c.id + '">' + A.esc(c.name) + "</a>").join("");
})();
