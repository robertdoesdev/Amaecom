(function () {
  const A = window.Amaecom;
  let dialog = null;
  let productId = null;
  let branchIndex = 0;

  function branchHtml(state, product) {
    const branches = state.branches;
    if (!branches.length) {
      return '<div class="empty"><h3>No Amaecom branch is listed in ' + A.esc(state.name) + " yet</h3>" +
        "<p>Call " + A.esc(A.contact.phone) + " or email " + A.esc(A.contact.email) + " and we will point you to the nearest branch.</p>" +
        '<button class="btn" type="button" data-action="change">Choose another state</button></div>';
    }
    const b = branches[Math.min(branchIndex, branches.length - 1)];
    const tabs = branches.length > 1
      ? '<div class="branch-tabs" role="group" aria-label="Branches in ' + A.esc(state.name) + '">' +
        branches.map((x, i) => '<button class="chip" type="button" data-branch="' + i + '" aria-pressed="' + (i === branchIndex) + '">' + A.esc(x.town || x.name) + "</button>").join("") + "</div>"
      : "";
    const title = b.town && branches.length > 1 ? b.name + ", " + b.town : b.name + (b.town ? ", " + b.town : "");
    const whatsapp = b.whatsapp
      ? '<a class="btn btn-ghost" href="https://wa.me/' + A.esc(b.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>' : "";
    const hours = b.hours ? "<p>" + A.esc(b.hours) + "</p>" : "";
    const confirm = product
      ? '<p class="note">Stock levels are not shown online. Call the branch to confirm the ' + A.esc(product.name) + " is available.</p>" : "";
    return tabs + '<div class="branch-card"><h3>' + A.esc(title) + "</h3><address>" + A.esc(b.address) + "</address>" + hours +
      '<div class="branch-actions"><a class="btn" href="' + A.telHref(b.phone) + '">Call ' + A.esc(b.phone) + "</a>" +
      '<a class="btn btn-ghost" href="' + A.mapsDirections(b.address) + '" target="_blank" rel="noopener">Get directions</a>' + whatsapp + "</div>" + confirm +
      '<iframe class="map-frame" title="Map of ' + A.esc(b.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + A.mapsEmbed(b.address) + '"></iframe></div>';
  }

  function render() {
    if (!dialog) return;
    const state = A.location.get();
    const product = productId ? A.productById(productId) : null;
    const head = dialog.querySelector("#store-heading");
    const body = dialog.querySelector(".drawer-body");
    if (!state) {
      head.textContent = "Find an Amaecom store";
      body.innerHTML = '<div class="empty"><h3>Choose your state first</h3><p>We show the branches in the state you are shopping from.</p>' +
        '<button class="btn" type="button" data-action="change">Choose your state</button></div>';
      return;
    }
    head.textContent = "Amaecom in " + state.name;
    body.innerHTML =
      (product ? '<p class="note" style="margin-top:0">Looking for: <strong>' + A.esc(product.name) + "</strong></p>" : "") +
      '<button class="link-button" type="button" data-action="change">Change state</button>' + branchHtml(state, product);
  }

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "drawer";
    dialog.setAttribute("aria-labelledby", "store-heading");
    dialog.innerHTML = '<div class="dialog-head"><h2 id="store-heading"></h2><button class="dialog-close" type="button" aria-label="Close">&times;</button></div><div class="drawer-body"></div>';
    document.body.appendChild(dialog);
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-branch]");
      if (tab) { branchIndex = Number(tab.dataset.branch); render(); return; }
      if (event.target.closest("[data-action='change']")) A.location.openPicker(false);
    });
    A.location.onChange(() => { branchIndex = 0; render(); });
  }

  A.stores = {
    open(opts) {
      productId = opts && opts.productId ? opts.productId : null;
      branchIndex = 0;
      if (!dialog) build();
      render();
      if (!dialog.open) dialog.showModal();
    }
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-find-store]");
    if (!trigger) return;
    event.preventDefault();
    A.stores.open({ productId: trigger.dataset.product || null });
  });
})();
