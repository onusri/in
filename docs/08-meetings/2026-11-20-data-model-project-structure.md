# Meeting Notes — 2026-11-20 — Data Model & Project Structure

- **Date:** 2026-11-20
- **Type:** Pre-code engineering deep-dive
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-040`…`D-043`; `docs/04-engineering/data-model.md`; `docs/04-engineering/folder-structure.md`

---

## Purpose

Deep-dive the data model and project structure before code, resolving the remaining schema and
organisation choices.

## Discussion

### Data model
- Reviewed catalog, commerce, accounts, content, and config entities; confirmed money-in-paise,
  immutable order snapshots, server-authoritative totals, transactional stock, and webhook idempotency.
- Resolved the open variant question: **normalised options** (`ProductOption` →
  `ProductOptionValue` → `VariantOptionValue`) rather than fixed columns or JSON.
- Confirmed a **separate `Inventory` table** per variant (quantity/reserved/threshold).
- Cart modelled as `Cart`/`CartItem` (guest by cookie token, merged on login).
- Payments: `Payment`, `Refund`, `PaymentWebhookEvent` (idempotency), `Shipment`, `Invoice`.
- Coupons: `Coupon` + `CouponRedemption` for usage enforcement.
- Returns: **admin-managed statuses + refunds** in v1; no self-service return entity.

### Project structure
- Confirmed **feature-based modules + route groups**: `src/app` for routes, `src/features/<domain>`
  for components/actions/queries/service/schema.
- Established rules: Server Components by default, Server Actions for mutations, no cross-feature DB
  access, `server-only` boundaries, Zod validation, no barrel files, config via `lib/settings.ts`.

## Decisions

| ID | Decision |
|---|---|
| `D-040` | Normalised variant options |
| `D-041` | Separate `Inventory` table |
| `D-042` | Returns admin-managed in v1 |
| `D-043` | Feature-based project structure + route groups |

## Consequences

- `data-model.md` and `folder-structure.md` updated to CONFIRMED with full detail.
- Variant attribute model removed from pending decisions.
- Phase 1 scaffold follows the documented structure and order.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Use documented schema/structure at scaffold | Developer — Phase 1 |
| 2 | Add GST rate/HSN table (still needed for tax) | Client (CA) |
| 3 | Consider `eslint-plugin-boundaries` in CI | Developer — Phase 1 |
