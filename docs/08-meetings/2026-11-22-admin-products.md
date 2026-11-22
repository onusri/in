# Meeting Notes — 2026-11-22 — Admin Products & Inventory

- **Date:** 2026-11-22
- **Type:** Admin catalogue build
- **Attendees:** Developer (agent)
- **Related:** `D-072`; `FR-ADM-01`, `FR-ADM-02`

---

## What was built

- `/admin/products`: search, status/category filters, price range, available stock, variant counts.
- `/admin/products/new` and `/admin/products/[id]`: create/edit product with:
  - Title, slug, category, type, descriptions, material/occasion/brand.
  - One option dimension (e.g. Size/Finish), variants, price, compare-at, stock on hand,
    low-stock threshold, active flag, generated-or-manual SKU.
  - Images (`/images/...` or ImageKit URLs), collections, SEO, featured, made-to-order lead time.
- **Archive, not delete**, preserves past order history; variants removed from the editor are archived.
- Stock cannot be set below already-reserved units; stock edits lock the inventory row so they
  serialise with checkout. Published products require an image and an active variant.
- Admin nav + dashboard low-stock links now point to products.
- Checkout now rejects archived products and inactive variants already sitting in a cart.

## Verification (real Neon data)

- Created a published product via the service; storefront query returned it, with option value,
  auto-SKU, stock, image, and collection.
- Edited price/stock and added a variant; storefront values updated.
- Stock below reserved rejected; transaction rolled back.
- Duplicate SKU and duplicate slug rejected.
- Archived product disappeared from the storefront.
- Cart quote: `ok` before archive → `OUT_OF_STOCK` after archive/inactive variant.
- Admin routes: unauth `307`; owner `200` for list/new/edit.
- Test product and cart cleaned up; **tests 34/34**, typecheck, lint, build pass.

## Known v1 limits

- Product editor supports **one option dimension**. The schema supports more; multi-option editing
  is deferred.
- No ImageKit upload UI yet; use local paths/ImageKit URLs.
- No categories/collections/size-guide admin, bulk stock, duplicate-product, image reordering, or
  slug redirects yet.
- No product-change audit log yet (`FR-ADM-11` remains open).
