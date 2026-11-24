# 2026-11-23 — Metal palette: gold and silver only

**Status:** CONFIRMED
**Attendees:** Bridge person, delivery team (agent)
**Scope:** Brand/catalogue correction (`D-120`).

## Context

The client confirmed that the range is **gold and silver only**. Copper is not a product material or
collection for ONUSRI. The instruction was to remove copper wherever it appears, not to add a
customer-facing "no copper" statement, and to keep the brand feeling premium.

## Decisions

- Remove the seeded `Copper Bridal Set` product and `Copper Bridal Sets` collection.
- Remove copper from current copy: home bridal/story lines, collections metadata, FAQ materials,
  brand SEO, seed category description, client questionnaires/checklists, and brand range terms.
- Keep the language positive and premium: reference Kesaxun, Dhulbiri, Golpota, silver earcuffs, and
  gold-tone bridal sets; do not write "we do not sell copper" on the storefront.
- Delete the copper rows in the database (no order, cart, or wishlist references existed) and let
  the seed clean up the same slugs on future runs.
- Add permanent redirects for the old copper product/collection URLs to `/collections/bridal`.
- Historical decisions and meeting notes remain as history; `D-120` supersedes the copper portion.
- Logged `D-120`.

## What changed

- `prisma/seed.ts`: copper product/collection removed; Bridal Sets description updated; cleanup
  deletes the old copper slugs.
- Storefront: home bridal/story copy, collections metadata, FAQ materials, brand SEO.
- Redirects: `/product/copper-bridal-set` and `/collections/copper-bridal-sets` → `/collections/bridal`.
- Client docs: brand questionnaire and content checklist range/product/collection lists.
- Docs: brand guidelines, client brief, website concept, site copy, README current state.
- Tests: nav fixtures no longer use a copper collection.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — pass.
- `npm run build` — pass.
- Search: no copper references remain in current storefront code, client docs, or active copy;
  only the seed cleanup, internal brand rule, and historical decision/meeting notes retain the word.
- Database: the copper product/collection delete returned 1 each; remaining copper products and
  collections = 0.
- Smoke: `/`, `/collections`, `/faq`, `/product/copper-bridal-set` (→ `/collections/bridal`), and
  `/collections/copper-bridal-sets` (→ `/collections/bridal`).

## Action items

| Action | Owner | Due |
|---|---|---|
| Review the gold/silver bridal range copy and any product photography | Bridge person / client | Before launch |
| Keep future product data to gold and silver materials/tones | Client / delivery team | Ongoing |
| Run the seed only on a disposable data set; it now removes the copper slugs | Delivery team | When reseeding |

## Open questions

- None blocking.
