# Meeting Notes — 2026-11-22 — Brand Copy & Assamese Catalogue Pass

- **Date:** 2026-11-22
- **Type:** Brand content + storefront copy + sample catalogue
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-084`-`D-089`; `03-design/site-copy.md`

---

## What changed

- Added the page-by-page copy source: `03-design/site-copy.md`.
- Rewrote storefront copy for the confirmed brand: ONUSRI, Axomiya gohona, Mekhela Sador,
  Kesaxun, Dhulbiri, Golpota, silver earcuffs, copper bridal sets, handcrafted in Duliajan.
- Home hero now uses the **client-supplied editorial image** at
  `public/images/lookbook/hero-assamese-bridal.jpg` (source PNG resized/JPEG; 2400x1018).
- Global chrome: announcement bar reads `system.announcement`; new nav/menu labels; footer contact
  block with both phones, WhatsApp, address, hours, map, Facebook; no public email/Instagram.
- Storefront pages rewritten: home, about, contact, lookbook, bespoke, FAQ, privacy, terms,
  shipping & returns, search, cart, checkout, confirmation, auth, account empty states, errors.
- Catalogue seed replaced with **11 sample Assamese products**, 8 collections, 7 categories:
  - Kesaxun Bridal Set, Dhulbiri Gold Necklace, Golpota Heritage Necklace, Silver Earcuffs,
    Copper Bridal Set, Ivory & Gold Mekhela Sador, Red Bridal Mekhela Sador, Temple Gold Bangle,
    Polki Bangle Stack, Bridal Cocktail Ring, Bridal Ensemble.
  - Price bands: under ₹10k / ₹10–25k / ₹25–50k / ₹50k+.
  - Launch offer: 10% off selected bridal pieces through 27 November 2026 (setting + sale prices).
- Legacy saree/lehenga/kurta/dupatta categories deactivated; old products archived (not deleted),
  preserving order item snapshots. `temple-gold-bangle` was reused for the new catalogue.

## Honest caveats

- **Product data and prices are sample placeholders** until client SKU data (`C-08`). They are not
  the final catalogue.
- **Shipping copy is Assamese/Northeast**, but checkout still uses the existing pan-India zone
  logic until the final serviceable pincode list (`C-14`/`D-086`) arrives.
- FAQ/shipping/privacy/terms are **drafts for client/legal approval**.
- Facebook exact page URL was not supplied; the site uses a Facebook search link in the meantime.
- Hero image is **editorial only**, not product photography; client photography still pending.

## Verification

- `/` 200 with new hero, promo, Assamese H1; mobile viewport 390 has no horizontal overflow.
- `/shop/necklaces`, `/shop/mekhela-sador`, `/collections`, `/collections/kesaxun`,
  `/product/kesaxun-bridal-set`, `/about`, `/contact`, `/custom-design`, `/faq`, `/lookbook`,
  `/privacy`, `/terms`, `/shipping-returns` → 200.
- Sitemap **36 URLs** (11 products, 7 categories, 8 collections, 10 static).
- Typecheck, lint, **tests 38/38**, build pass.
- Legacy category route still renders the not-found view (dev status streamed as 200); no site link
  points to it.

## Pending

- Final SKU/product data and photography (`C-08`/`C-09`); size charts (`C-10`).
- Serviceable pincode list and checkout restriction (`C-14`); Shiprocket/MSG91 accounts.
- Client/legal approval of policy copy; exact Facebook URL.
- Promo automatic expiry/admin editing with the settings hub.
