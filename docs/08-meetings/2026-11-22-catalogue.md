# Meeting Notes — 2026-11-22 — Phase 2 Catalogue

- **Date:** 2026-11-22
- **Type:** Phase 2 implementation
- **Attendees:** Developer (agent); bridge person approved start
- **Related:** `D-063`; `docs/03-design/image-credits.md`

---

## What was built

- **Home:** hero, collections, new arrivals, best sellers, brand story, custom-design CTA,
  lookbook teaser, contact CTA.
- **PLP:** `/shop/[category]` with price filter links and sort (newest / price asc / desc).
- **Collections:** `/collections`, `/collections/[slug]`.
- **PDP:** `/product/[slug]` with gallery, variant selector, size guide, trust strip, care/shipping
  accordions, related products, Product JSON-LD.
- **Storefront shell:** header (logo, shop dropdown, nav, account/wishlist/cart), mobile menu, footer.
- **Supporting pages:** cart placeholder, lookbook, about, contact, blog/custom-design/FAQ/legal
  placeholders.
- **Seed:** 8 products across 8 categories, 19 variants, 10 images, 3 collections, outfit size guide.

## Placeholder imagery

- **CC0 / public-domain images** from Openverse (Rawpixel, Flickr, pd.w.org), cropped to 4:5 with
  `sharp`.
- Recorded in `docs/03-design/image-credits.md`.
- **Replace with client photography before launch.**

## Verification

- `typecheck`, `lint`, `tests 3/3`, `build` → all pass.
- Production server checks:
  - `/` **200**, contains Onusri
  - `/shop/lehengas` **200**, contains “Banarasi Red Lehenga”
  - `/product/banarasi-red-lehenga` **200**, contains “7-day returns”
  - `/collections/bridal` **200**, contains “Kundan Choker Set”
  - `/lookbook` **200**, `/cart` **200**
  - `/api/health` → `{"ok":true,"service":"onusri-api","db":"up"}`

## Notes

- Add-to-cart is a **preview** until Phase 3; it shows a message instead of mutating a cart.
- Search is still a Should/Could item; not built yet.
- Empty categories (Rings, Sarees, Kurta Sets, Dupattas) render the empty state.

## Next

- Phase 3 cart + Razorpay/COD checkout.
- Replace placeholder images when the client photography arrives.
- Consider adding ISR revalidation to catalogue pages.
