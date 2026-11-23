# Meeting Notes - 2026-11-23 - Jewellery-Only Range & Brand Name

- **Date:** 2026-11-23
- **Type:** Scope + brand correction
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-103`, `D-104`; supersedes outfit portions of `D-085`/`D-090`

---

## Direction

1. **Jewellery only.** ONUSRI sells Assamese jewellery (Axomiya gohona). It does **not** sell
   Mekhela Sador or any outfits. Bridal is a jewellery edit, not an outfit line.
2. **Brand name.** Full name is **ONUSRI Axomiya Gohona**; short name is **ONUSRI**.
   - Short name: wordmark, header, SEO titles, OG/social, product/collection chrome.
   - Full name: legal pages, auth (login/register), footer brand line/copyright, client documents,
     internal documentation.
   - The spelling **ONUSREI** is not used anywhere.
3. **Outfit data.** The bridge approved **deleting** the seeded Mekhela Sador / Bridal Outfits
   products, categories, and size guide from Neon, not archiving.

## What changed - documents

- Decision log: `D-103` (jewellery-only range) and `D-104` (brand-name usage).
- Brand docs: brand profile, tagline, balance, range terms, imagery, copy rules.
- Product docs: vision, concept/IA, requirements, feature scope, personas.
- Design docs: site copy deck, content style guide, design language, theme instructions,
  UI inventory (hero copy).
- Engineering/ops: data model (`ProductType`), SEO keywords.
- Project: client dependencies (C-07/C-10).
- Client pack: proposal, SOW, brand questionnaire, content checklist, next steps.
- Skill + `AGENTS.md` snapshot.

## What changed - code

- `src/lib/brand.ts`: full/short name, tagline, SEO title/description.
- `src/config/settings.ts`: default SEO description.
- Home, nav (desktop + mobile), footer, search, about, contact, collections, cart, lookbook, FAQ,
  custom design, blog: outfit references removed; full name added where required.
- Admin product form/schema: product type is `JEWELLERY` only.
- Seed: outfit categories, products, collections copy, and outfit size guide removed.

## Data cleanup

- Delete outfit variants from carts first (FK is `Restrict`).
- Delete all `OUTFIT` products (order items keep their snapshots via `SetNull`).
- Delete the `Mekhela Sador` and `Bridal Outfits` categories and the outfit size guide.
- Remove `OUTFIT` from the `ProductType` enum.

## Verification

- `typecheck`, lint, unit tests, build.
- Smoke: home, shop, collections, PDP, cart, search, about, contact, FAQ, lookbook, legal pages.
- Confirm no `Mekhela`/`Sador`/`outfit` references remain in code or current docs.

## Follow-ups

- Client photography brief is now jewellery-only (no on-model outfits).
- `C-10` is jewellery length/size specs only.
- Existing order history for outfit products (if any) keeps its item snapshots; no data loss.
