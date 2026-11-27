(function () {
  const A = window.Amaecom;
  const get = A.productById;

  function slideHtml(c, index) {
    const ps = c.products.map(get);
    const eager = index === 0;
    const text = '<div class="slide-text"><h2>' + A.esc(c.headline) + "</h2><p>" + A.esc(c.copy) + '</p><a class="btn" href="' + c.cta.href + '">' + A.esc(c.cta.label) + "</a></div>";
    let media;
    if (c.layout === "pair") media = '<div class="slide-media">' + ps.map((p) => "<div>" + A.img(p, { eager }) + "</div>").join("") + "</div>";
    else media = '<div class="slide-media">' + A.img(ps[0], { eager }) + "</div>";
    const body = c.layout === "wide" ? media + text : text + media;
    return '<div class="slide tone-' + c.tone + " " + c.layout + '" role="group" aria-roledescription="slide" aria-label="' + (index + 1) + " of " + A.campaigns.length + '">' + body + "</div>";
  }

  function carousel() {
    const host = document.getElementById("campaign");
    if (!host) return;
    A.campaigns = window.AMAECOM_CAMPAIGNS;
    host.innerHTML =
      '<div class="wrap"><div class="campaign-track" id="track" tabindex="0" aria-label="Featured products" aria-roledescription="carousel">' +
      A.campaigns.map(slideHtml).join("") + "</div>" +
      '<div class="campaign-bar"><div class="dots" id="dots"></div><div class="shelf-controls" style="display:flex">' +
      '<button class="round-btn" type="button" id="pause" aria-label="Pause slideshow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg></button>' +
      '<button class="round-btn" type="button" id="prev" aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="round-btn" type="button" id="next" aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div></div>';

    const track = document.getElementById("track");
    const slides = Array.from(track.children);
    const dots = document.getElementById("dots");
    const pauseBtn = document.getElementById("pause");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0, timer = null, paused = reduce;

    dots.innerHTML = slides.map((s, i) => '<button type="button" aria-label="Go to slide ' + (i + 1) + '"></button>').join("");
    const dotEls = Array.from(dots.children);
    const pad = () => parseFloat(getComputedStyle(track).paddingLeft);

    function go(i) {
      current = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[current].offsetLeft - pad(), behavior: reduce ? "auto" : "smooth" });
    }
    function paint() {
      const left = track.scrollLeft + pad();
      let best = 0;
      slides.forEach((s, i) => { if (Math.abs(s.offsetLeft - left) < Math.abs(slides[best].offsetLeft - left)) best = i; });
      current = best;
      dotEls.forEach((d, i) => d.setAttribute("aria-current", String(i === best)));
    }
    function start() { stop(); if (!paused) timer = setInterval(() => go(current + 1), 6500); }
    function stop() { clearInterval(timer); }
    function paintPause() {
      pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      pauseBtn.innerHTML = paused
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
    }

    let ticking = false;
    track.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { paint(); ticking = false; }); } });
    dotEls.forEach((d, i) => d.addEventListener("click", () => go(i)));
    document.getElementById("prev").addEventListener("click", () => go(current - 1));
    document.getElementById("next").addEventListener("click", () => go(current + 1));
    pauseBtn.addEventListener("click", () => { paused = !paused; paintPause(); paused ? stop() : start(); });
    host.addEventListener("mouseenter", stop);
    host.addEventListener("mouseleave", start);
    host.addEventListener("focusin", stop);
    host.addEventListener("focusout", start);
    track.addEventListener("touchstart", stop, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
    });
    paint(); paintPause(); start();
  }

  function shelf(hostId, list, opts) {
    const host = document.getElementById(hostId);
    if (!host) return;
    const row = host.querySelector(".shelf");
    row.innerHTML = list.map(A.tile).join("");
    const controls = host.querySelector(".shelf-controls");
    if (controls) A.shelfControls(row, controls);
  }

  function pick(ids) { return ids.map(get).filter(Boolean); }

  function storeBand() {
    const host = document.getElementById("store-band-body");
    if (!host) return;
    function paint() {
      const s = A.location.get();
      if (!s) {
        host.innerHTML = '<p>Choose your state and we will show the Amaecom branches near you.</p><button class="btn" type="button" id="band-choose">Choose your state</button>';
        host.querySelector("#band-choose").addEventListener("click", () => A.location.openPicker(false));
        return;
      }
      if (!s.branches.length) {
        host.innerHTML = '<div class="branch"><strong>' + A.esc(s.name) + '</strong><p>No branch is listed here yet. Call ' + A.esc(A.contact.phone) + ' and we will help.</p></div>' +
          '<button class="btn" type="button" data-find-store>See your options</button>';
        return;
      }
      const b = s.branches[0];
      const more = s.branches.length > 1 ? "<p>" + (s.branches.length - 1) + " more in " + A.esc(s.name) + "</p>" : "";
      host.innerHTML = '<div class="branch"><strong>' + A.esc(b.name) + (b.town ? ", " + A.esc(b.town) : "") + "</strong><p>" + A.esc(b.address) + "</p><p>" + A.esc(b.phone) + "</p>" + more +
        '<button class="btn" type="button" data-find-store>Open map and directions</button></div>';
    }
    paint();
    A.location.onChange(paint);
  }

  carousel();
  document.getElementById("category-mosaic").innerHTML = A.categories.map(A.categoryTile).join("");
  shelf("shelf-best", A.products.filter((p) => p.bestSeller));
  shelf("shelf-kitchen", A.productsIn("kitchen-appliances"));
  shelf("shelf-entertainment", A.productsIn("televisions").concat(A.productsIn("audio").filter((p) => p.availability !== "out-of-stock")));
  shelf("shelf-cooling", A.productsIn("freezers").concat(A.productsIn("refrigerators").filter((p) => !p.categoryIds.includes("freezers"))));
  shelf("shelf-power", A.productsIn("generators").concat(A.productsIn("solar-fans")));
  storeBand();
})();
