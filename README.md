# Amaecom Global website

HTML, CSS and vanilla JavaScript. No build step. Open index.html through any static server, for example `python3 -m http.server`, then visit http://localhost:8000.

- data/ holds products, categories, stores and campaigns. Add a product by adding an object to data/products.js.
- js/main.js holds shared helpers. Each page loads only the scripts it needs.
- css/style.css holds tokens, base and layout. components.css holds components. responsive.css holds breakpoints.
- NEEDS-CONFIRMATION.md lists every gap and discrepancy found in the source material.
- data/offers.js holds the special offers page content. data/chat.js holds the demo chat content. SPECIAL-OFFERS-INPUT.md explains both and lists what you still need to supply.
