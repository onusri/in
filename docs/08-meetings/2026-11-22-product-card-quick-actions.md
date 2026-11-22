# Meeting Notes — 2026-11-22 — Product Card Quick Actions

- **Date:** 2026-11-22
- **Type:** UI/UX + commerce interaction (bridge-authorized feature in the UI session)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-101`; `D-074`, `D-076`, `D-081`; `UI-15`, `UI-37`

---

## Direction

- Site-wide "group block" = the product card used across home, PLP, collection, search, wishlist and
  related products.
- Product cards should support **quick actions without navigating to the PDP**:
  **Add to cart**, **Wishlist**, **Quick view**.
- Rethink each element's style within the locked "Heirloom Modern" system — no re-anchoring
  (`D-081`).

## Design

- **Quiet action rail** below the price: an outline **Add to cart** (single variant) or **Choose options**
  (multi-variant) button plus a 44px **Quick view** icon button. Always visible, so touch users do
  not depend on hover.
- **Floating wishlist heart** on the image, 44px round surface with a brass hairline feel; filled red
  when saved. Sold-out/sale/made-to-order badges stack top-left.
- **Image** gets a warm hairline ring and a soft `shadow-md` on hover; the existing zoom stays
  `motion-safe`.
- **Title** stays Inter medium (`D-100`); title hover uses the site red. Add-to-cart is outline to
  preserve red for primary actions (the quick-view modal CTA).
- **Quick view** is the signature move: one shared native `<dialog>` — a "jewellery box" with the
  4:5 image, product data, variant choice, add to cart, wishlist, and a full-details link. Portalled
  to body; native focus trap; ESC/backdrop/close; body scroll lock; focus returns to the trigger.

## Behaviour

- Single active variant → direct add; status changes to **Added**, then resets after 2.5s; an
  `aria-live` message announces it; the header cart refreshes.
- Multiple variants → **Choose options** opens the quick view so the shopper chooses; no guessed variant.
- Wishlist uses the existing authenticated toggle; the grid fetches saved IDs so hearts render
  correctly on first paint and after refresh.
- Unavailable products show **Sold out** with a disabled CTA; quick view still opens for details.
- Card image and title are the only links to the PDP; action buttons are siblings, not nested
  inside an anchor.

## What changed

- `queries.ts`: card data now includes `shortDescription` + `variants` (option labels and stock);
  shared `toProductCardData`/`toVariantData` helpers; wishlist page reuses the same mapper.
- `product-grid.tsx`: fetches wishlist IDs for the signed-in customer and renders the interactive
  grid; `product-grid-client.tsx` owns the single quick-view state.
- `product-card.tsx`: rewritten as the quick-action card; `product-quick-view.tsx`: new shared modal.
  The dialog sizes to its content on desktop (`sm:h-fit`, no fixed image min-height); the image
  column stretches to the details height, so there is no dead space below the content. Native
  modal `inset: 0` plus `h-auto` was the cause of the earlier empty bottom.
- `wishlist-button.tsx`: added icon-only mode and pending/error states.
- `account/wishlist`: now uses `ProductGrid` (no duplicate card + button stack).
- Docs: `D-101`, `UI-15`/`UI-37`, theme/design-language/inventory/guardrail register + ledger.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 47/47 pass (new quick-add tests).
- `npm run build` — pass.
- Headless Chrome measurement at 1902×984: dialog, inner grid, image column and details column all
  470px tall — no bottom dead space (previously the dialog filled to its 90dvh max).
- PLP smoke HTML: cards render the wishlist trigger, Add to cart rail, Quick view trigger, and
  Inter product names; no nested interactive markup.
- Browser sign-off still recommended for the modal feel and mobile grid at 360.

## Not built

- No toast system; card/dialog use inline + `aria-live` status.
- Quick view uses the primary card image only (no gallery).
- Quote/variant depth stays on the PDP; quick view is intentionally one decision deep.
