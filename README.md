# AFTER 6 — Restaurant & Bar
Public single-page website. Static HTML, CSS and vanilla JavaScript, existing GitHub Pages architecture. The separate After6.POS project owns all business operations and future integration.

## Review
Open index.html using a local static HTTP server. The website is in preview mode, no live transactions, tracking, booking, confirmed business details or alcohol promotions. The complete 70-card legacy inventory is in docs/after6/menu-inventory.json; 44 food/non-alcoholic records are rendered in the page, with 26 alcohol records retained offline for approval. Prices and dietary labels are preliminary. Archived gallery imagery is explicitly marked unverified and opt-in. No third-party UI code or paid dependencies copied; original native implementations use the visual concepts in the master plan. Existing MIT license remains unchanged.

See docs/after6/UI_MASTER_PLAN.md and docs/after6/CP-002.md. No merge or deployment until owner acceptance. Run node scripts/verify-ui.cjs for static checks. Browser/device and accessibility tests remain required.
