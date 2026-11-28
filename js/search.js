(function () {
  const A = window.Amaecom;
  const input = document.getElementById("site-search");
  const list = document.getElementById("suggest-list");
  if (!input || !list) return;

  A.haystack = (p) =>
    [p.name, p.brand || "", p.categoryIds.map((id) => A.categoryById(id).name).join(" "),
      (p.tags || []).join(" "), p.variants.map((v) => v.options.join(" ")).join(" ")].join(" ").toLowerCase();

  A.matches = (query) => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    return A.products.filter((p) => { const h = A.haystack(p); return tokens.every((t) => h.includes(t)); });
  };

  let active = -1;
  const items = () => Array.from(list.querySelectorAll("a"));
  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; };

  function mark(i) {
    const links = items();
    links.forEach((a, n) => a.setAttribute("aria-selected", String(n === i)));
    active = i;
  }

  function show() {
    const q = input.value.trim();
    if (q.length < 2) { close(); return; }
    const found = A.matches(q);
    list.innerHTML = found.length
      ? found.slice(0, 6).map((p) =>
        '<a role="option" aria-selected="false" href="product.html?id=' + encodeURIComponent(p.id) + '">' + A.img(p, { alt: "" }) +
        "<span>" + A.esc(p.name) + "<br><small>" + A.esc(A.primaryCategory(p).name) + "</small></span></a>").join("") +
        '<a role="option" aria-selected="false" href="products.html?q=' + encodeURIComponent(q) + '"><span></span><span>See all results for ' + A.esc(q) + "</span></a>"
      : '<p class="suggest-none">No products match "' + A.esc(q) + '". Try a brand or a category.</p>';
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    active = -1;
  }

  input.addEventListener("input", show);
  input.addEventListener("keydown", (event) => {
    const links = items();
    if (event.key === "ArrowDown" && links.length) { event.preventDefault(); mark((active + 1) % links.length); }
    else if (event.key === "ArrowUp" && links.length) { event.preventDefault(); mark((active - 1 + links.length) % links.length); }
    else if (event.key === "Enter" && active >= 0) { event.preventDefault(); links[active].click(); }
    else if (event.key === "Escape") close();
  });
  document.addEventListener("click", (event) => { if (!event.target.closest(".search")) close(); });
  const preset = A.param("q");
  if (preset && document.body.dataset.page === "products") input.value = preset;
})();
