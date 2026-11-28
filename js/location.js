(function () {
  const A = window.Amaecom;
  const KEY = "amaecom.state";
  const SKIP = "amaecom.state.skipped";
  const listeners = [];
  let dialog = null;

  const loc = (A.location = {
    get() { const id = A.store.get(KEY); return id ? A.stateById(id) || null : null; },
    set(id) {
      A.store.set(KEY, id);
      listeners.forEach((fn) => fn(loc.get()));
    },
    onChange(fn) { listeners.push(fn); },
    label() { const s = loc.get(); return s ? s.name : "Choose your state"; }
  });

  function branchNote(state) {
    const n = state.branches.length;
    if (!n) return "No branch listed yet";
    return n === 1 ? "1 branch" : n + " branches";
  }

  function build(first) {
    if (dialog) dialog.remove();
    dialog = document.createElement("dialog");
    dialog.className = "state-dialog" + (first ? " is-first" : "");
    dialog.setAttribute("aria-labelledby", "state-title");
    dialog.innerHTML =
      '<div class="dialog-head"><div><h2 id="state-title">Which state are you shopping from?</h2>' +
      '<p class="note">We use this to show the Amaecom branches closest to you. You can change it at any time.</p></div>' +
      '<button class="dialog-close" type="button" aria-label="Close">&times;</button></div>' +
      '<div class="state-body"><div class="field state-search"><label for="state-filter">Find your state</label>' +
      '<input class="input" id="state-filter" type="search" autocomplete="off" placeholder="Start typing, for example Lagos"></div>' +
      '<div class="state-list" id="state-list"></div><p class="empty" id="state-empty" hidden>No state matches that search.</p></div>' +
      (first ? '<div class="state-foot"><button class="link-button" type="button" id="state-skip">Browse without choosing</button></div>' : "");
    document.body.appendChild(dialog);

    const list = dialog.querySelector("#state-list");
    const filter = dialog.querySelector("#state-filter");
    const empty = dialog.querySelector("#state-empty");
    const current = loc.get();

    function render() {
      const term = filter.value.trim().toLowerCase();
      const matches = A.states.filter((s) => s.name.toLowerCase().includes(term));
      list.innerHTML = matches.map((s) =>
        '<button type="button" data-id="' + s.id + '"' + (current && current.id === s.id ? ' aria-current="true"' : "") + ">" +
        A.esc(s.name) + "<small>" + branchNote(s) + "</small></button>").join("");
      empty.hidden = matches.length > 0;
    }

    render();
    filter.addEventListener("input", render);
    list.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-id]");
      if (!btn) return;
      loc.set(btn.dataset.id);
      dialog.close();
    });
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    const skip = dialog.querySelector("#state-skip");
    if (skip) skip.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      if (!loc.get()) { try { window.sessionStorage.setItem(SKIP, "1"); } catch (e) { /* ignore */ } }
    });
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  }

  loc.openPicker = (first) => {
    build(Boolean(first));
    dialog.showModal();
    dialog.querySelector("#state-filter").focus();
  };

  document.addEventListener("DOMContentLoaded", () => {
    let skipped = false;
    try { skipped = window.sessionStorage.getItem(SKIP) === "1"; } catch (e) { /* ignore */ }
    if (!loc.get() && !skipped && document.body.dataset.page !== "404") loc.openPicker(true);
  });
})();
