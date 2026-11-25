# Meeting Notes — 2026-11-24 — Bag Quick-View Drawer

- **Date:** 2026-11-24
- **Type:** Feature build (new pattern; authorized by bridge)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-137`; `D-135` (bag terminology); composition skill (provider-owned state, compound dialog); frontend-design skill (brand-locked anchor)

---

## Direction

Advanced bag/cart: a quick view with the full line list, add/remove ability, live
total count, and View bag / Checkout options. Mobile-first.

## Design (skills)

- **Anchor:** inherited Heirloom Modern / Quiet Gallery — brand locked (`D-081`).
- **Differentiator:** bag-as-chapter — the sheet opens with the same ChapterLabel +
  count grammar as the listing headers, so the drawer reads as a page, not a popup.
- **Composition:** one provider owns state; header trigger, dialog shell, and content
  share it (no prop drilling); drawer-local rows reuse the cart server actions.

## Implemented

- `features/cart/components/cart-drawer.tsx`: provider + `useCartDrawer` + header
  trigger (same 44px icon + badge) + native-dialog sheet + lazy content + compact
  rows (stepper/remove via shared actions) + subtotal/GST + View bag / Checkout.
- `fetchCart` server action (JSON-safe `CartData` DTO).
- Layout wraps the storefront in the provider and mounts the drawer; header bag link
  becomes the trigger; PDP/cards/quick-view open the drawer on successful add
  (quick view closes first; redundant inline success messages removed, errors stay).
- Slide-in token `--animate-drawer-in` (motion-safe); `brass-soft` focus on the veil
  is inherited from the dialog backdrop idiom; close-on-navigate guards same-layout
  link clicks; body scroll lock with native focus return.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 85/85 pass.
- `npm run build` — pass (after fixing a prerender crash: unconditional portal to
  `document.body`; fixed with a `useSyncExternalStore` client-only mount).
- Home renders 200 with the trigger in the header.
- Open/fetch/mutate flows need a real browser pass — recorded here, not assumed.

## Docs updated (same session)

- Decision log: `D-137` (CONFIRMED; placed last after a mid-session ordering repair —
  no history edited).
- `03-design/ui-guardrails.md`: cart drawer canonical row.
- `03-design/ui-inventory.md`: Bag section.
- `03-design/ui-audit.md`: verification entry.

## Action items

| Action | Owner | Due |
|---|---|---|
| Browser pass: open from header, add-to-bag auto-open, stepper/remove, View bag / Checkout, mobile sheet, Escape/backdrop/close, focus return | Bridge person | Next review |

## Open questions

None.

---

## Refinement — premium mini-cart (same day, `D-153`)

- Rail widened to 480px (`sm:max-w-[480px]`); thumbs to 80px square and linked to
  PDPs; prices right-aligned with struck compare-at totals (exposed via
  `CartLineData.compareAtPricePaise`); steppers gain sold-out/low-stock states.
- Free-shipping meter driven by the live `commerce.freeShippingThresholdPaise`
  setting (₹1,999 default confirmed) — progress + unlocked success state.
- Footer: prominent subtotal, solid-olive Proceed to checkout, outlined View bag.
- Empty state: minimal bag icon, "Your bag is waiting", supporting line, Explore.
- Verified: typecheck ✓, lint ✓, tests ✓, build ✓.
- Docs: `D-153` logged; inventory + audit updated above.

---

## Revision — optimistic + cached data (same day, `D-139`)

- **Trigger:** bridge report — drawer list loading and update re-renders too slow.
- **Fix:** provider-cached bag (instant reopen, silent refresh); optimistic steppers
  converging via one silent refetch; header count from mutation results; removed
  `router.refresh()` from PDP/card/quick-view adds and drawer rows (bag page keeps its
  own server refresh).
- **Verification:** typecheck ✓, lint ✓, tests 85/85 ✓, build ✓, home → 200.
- **Docs:** `D-139` logged; audit entry above.

---

## Revision — never auto-open (same day, `D-138`)

- **Trigger:** bridge issue report — drawer opening after each add-to-bag action.
- **Decision:** manual open only via the header trigger (first-add-only and
  every-time variants offered; bridge chose never). Inline confirmation restored:
  PDP success + View bag link (errors danger-styled), card Added state, quick-view
  success + View bag link (closes the dialog on navigate).
- **Verification:** typecheck ✓, lint ✓, tests 85/85 ✓, build ✓.
- **Docs:** `D-138` logged; `UI` audit entry above.
