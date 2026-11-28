(function () {
  const A = window.Amaecom;

  function brandsOf(p) { return p.brand ? p.brand.split(" / ") : []; }

  A.listing = function (root, opts) {
    const base = opts.categoryId ? A.productsIn(opts.categoryId) : A.products;
    const allBrands = Array.from(new Set(base.flatMap(brandsOf))).sort();
    const state = {
      q: A.param("q") || "",
      cat: opts.chips ? A.param("c") || "all" : "all",
      sort: A.param("sort") || "featured",
      avail: A.param("avail") || "all",
      brands: (A.param("brand") || "").split(",").filter(Boolean)
    };
    let panelOpen = state.brands.length > 0 || state.avail !== "all";

    root.innerHTML =
      (opts.chips ? '<div class="cat-chips" role="group" aria-label="Category" id="chips"></div>' : "") +
      '<div class="toolbar"><p class="count" id="count" aria-live="polite"></p>' +
      '<label class="visually-hidden" for="list-search">Search this list</label>' +
      '<input class="input" id="list-search" type="search" placeholder="Search the catalogue" autocomplete="off">' +
      '<label class="visually-hidden" for="list-sort">Sort</label>' +
      '<select class="select" id="list-sort"><option value="featured">Sort: Featured</option><option value="price-asc">Price: low to high</option>' +
      '<option value="price-desc">Price: high to low</option><option value="name">Name: A to Z</option></select>' +
      '<button class="filter-toggle" type="button" id="filter-toggle" aria-expanded="false" aria-controls="filter-panel">Filters</button></div>' +
      '<div class="filter-panel" id="filter-panel" hidden></div><div class="grid" id="grid"></div><div id="empty"></div>';

    const $ = (id) => root.querySelector("#" + id);
    const search = $("list-search"), sort = $("list-sort"), toggle = $("filter-toggle"), panel = $("filter-panel");
    search.value = state.q;
    sort.value = state.sort;

    panel.innerHTML =
      '<fieldset><legend>Brand</legend>' + allBrands.map((b) =>
        '<label class="check"><input type="checkbox" name="brand" value="' + A.esc(b) + '"> ' + A.esc(b) + "</label>").join("") + "</fieldset>" +
      '<fieldset><legend>Availability</legend>' +
      [["all", "All"], ["in-stock", "In stock"], ["out-of-stock", "Out of stock"]].map((o) =>
        '<label class="check"><input type="radio" name="avail" value="' + o[0] + '"> ' + o[1] + "</label>").join("") + "</fieldset>" +
      '<div><button class="btn btn-ghost" type="button" id="clear-filters">Clear all filters</button></div>';

    function syncPanel() {
      panel.hidden = !panelOpen;
      toggle.setAttribute("aria-expanded", String(panelOpen));
      const active = state.brands.length + (state.avail !== "all" ? 1 : 0);
      toggle.textContent = active ? "Filters (" + active + ")" : "Filters";
      panel.querySelectorAll("input[name=brand]").forEach((i) => { i.checked = state.brands.includes(i.value); });
      panel.querySelectorAll("input[name=avail]").forEach((i) => { i.checked = i.value === state.avail; });
    }

    function drawChips() {
      const host = $("chips");
      if (!host) return;
      host.innerHTML = '<button class="chip" type="button" data-cat="all" aria-pressed="' + (state.cat === "all") + '">All products</button>' +
        A.categories.map((c) => '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' +
          A.esc(c.name) + "</button>").join("");
    }

    function filtered() {
      let list = base.slice();
      if (state.cat !== "all") list = list.filter((p) => p.categoryIds.includes(state.cat));
      if (state.q.trim()) {
        const tokens = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        list = list.filter((p) => { const h = A.haystack(p); return tokens.every((t) => h.includes(t)); });
      }
      if (state.brands.length) list = list.filter((p) => brandsOf(p).some((b) => state.brands.includes(b)));
      if (state.avail !== "all") list = list.filter((p) => p.availability === state.avail);
      const byPrice = (high) => (a, b) => {
        const x = A.sortPrice(a, high), y = A.sortPrice(b, high);
        if (x == null) return 1;
        if (y == null) return -1;
        return high ? y - x : x - y;
      };
      if (state.sort === "price-asc") list.sort(byPrice(false));
      if (state.sort === "price-desc") list.sort(byPrice(true));
      if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
      return list;
    }

    function pushUrl() {
      const params = new URLSearchParams(window.location.search);
      const set = (k, v, empty) => (v === empty || !v ? params.delete(k) : params.set(k, v));
      set("q", state.q.trim(), "");
      if (opts.chips) set("c", state.cat, "all");
      set("sort", state.sort, "featured");
      set("avail", state.avail, "all");
      set("brand", state.brands.join(","), "");
      const qs = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
    }

    function draw() {
      const list = filtered();
      $("count").textContent = list.length === 1 ? "1 product" : list.length + " products";
      $("grid").innerHTML = list.map(A.tile).join("");
      $("empty").innerHTML = list.length ? "" :
        '<div class="empty"><h2>No products match</h2><p>Try a different search or remove a filter.</p>' +
        '<button class="btn" type="button" id="empty-clear">Clear all filters</button></div>';
      syncPanel();
      drawChips();
      pushUrl();
    }

    function clearAll() {
      state.q = ""; state.cat = "all"; state.sort = "featured"; state.avail = "all"; state.brands = [];
      search.value = ""; sort.value = "featured";
      draw();
    }

    let timer;
    search.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { state.q = search.value; draw(); }, 150); });
    sort.addEventListener("change", () => { state.sort = sort.value; draw(); });
    toggle.addEventListener("click", () => { panelOpen = !panelOpen; syncPanel(); });
    panel.addEventListener("change", (event) => {
      if (event.target.name === "brand") {
        state.brands = Array.from(panel.querySelectorAll("input[name=brand]:checked")).map((i) => i.value);
      } else if (event.target.name === "avail") state.avail = event.target.value;
      draw();
    });
    root.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-cat]");
      if (chip) { state.cat = chip.dataset.cat; draw(); return; }
      if (event.target.id === "clear-filters" || event.target.id === "empty-clear") clearAll();
    });
    draw();
  };
})();
