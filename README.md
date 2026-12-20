# AFTER 6 — Restaurant & Bar

Owner-approved replacement website for the existing venue domain: https://theliquidlounge.in/. Responsive static HTML, CSS and JavaScript, with ten dedicated pages, a Menu V2 catalogue (35 food/non-alcoholic, 15 bar review selections, 6 proposed combos), cinematic concept images and local-only reservation planning.

## Deploy
`node scripts/verify-ui.cjs` validates source and assets; `node scripts/build-pages.cjs` stages the public website in `_site/`. The single GitHub Pages workflow deploys the staged artifact only on main. Development checkpoints and archived inventory are not public runtime content.

## Scope
Pre-opening information remains clearly marked: illustrations are concepts, prices and operating details require confirmation, bar catalogue is review-only, no live booking/order/payment. After6.POS is separate and unchanged. Pre-opening noindex retained until business launch is approved. MIT license preserved.
