(function () {
  const A = window.Amaecom;
  const root = document.getElementById("listing");
  if (!root) return;
  A.listing(root, { chips: true });
})();
