# Meeting Notes — 2026-11-24 — Footer Policies Column

- **Date:** 2026-11-24
- **Type:** UI design (layout only; no copy written)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-143`; `D-099` (footer layout)

---

## Direction

Grow the footer with a new Policies group listing all required policies —
disclaimer, shipping, privacy, terms, return-refund, cancellation, buyback (if),
exchange (if). Design the footer first; policy copy comes later.

## Mapping (every link lands on a real page)

| Column item | Target | Basis |
|---|---|---|
| Disclaimer | `/terms` | Liability and law section |
| Shipping Policy | `/shipping-returns` | Dedicated page |
| Privacy Policy | `/privacy` | Dedicated page |
| Terms of Service | `/terms` | Dedicated page |
| Returns & Refunds | `/shipping-returns` | Returns and exchanges + Refunds sections |
| Cancellation Policy | `/terms` | Orders and payment covers order cancellation + refund |
| Exchange Policy | `/shipping-returns` | Returns and exchanges section |
| Buyback Policy | — omitted | No such policy exists; joins the column if the business confirms one |

Help trims to Contact / FAQ / Size Guide (Shipping & Returns now lives once, in
Policies). Bottom-bar Privacy / Terms stay. Grid rebalanced to
`1.6fr 1fr 0.9fr 1.1fr 0.9fr 1.3fr` at `lg+`.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass.
- `/shop` → 200 with the Policies column; no dead links (Buyback absent, not dangling).

---

## Fix — duplicate React keys (same day)

- Console error: `FooterColumn` keyed links by `href`, and the Policies column
  reuses `/terms` and `/shipping-returns` across items — duplicate keys.
- Fix: key by `label::href` (also hardens the DB-driven Shop column).
- Verified: typecheck ✓, lint ✓, `/shop` → 200.

## Docs updated (same session)

- Decision log: `D-143` (CONFIRMED; supersedes `D-099` layout portion).
- `03-design/ui-inventory.md`: footer section (six columns + Policies list).
- `03-design/ui-guardrails.md`: footer register row (dead policy links added to the ledger).
- `03-design/ui-audit.md`: verification entry.

## Open questions

- Confirm whether a buyback policy will exist; if yes, it needs business terms plus copy before joining the column.
- Standalone disclaimer/cancellation/exchange pages (vs anchored sections) when policy copy is written.

---

## Revision — bottom bar payment marks (same day, `D-144`)

- Bridge: remove bottom-right policy links, add accepted-online-payment icons; download the files.
- Bottom bar now shows UPI, Visa, Mastercard, RuPay marks (Simple Icons CC0 for Visa/Mastercard; NPCI PD-textlogo files from Wikimedia Commons for UPI/RuPay — nominative fair-use acceptance marks; credits in `image-credits.md`) on white pills; legal links already live in Policies.
- No live-payment claim is made — checkout stays paused per `D-109`; the marks state the Razorpay plan.
- Verified: typecheck ✓, lint ✓, `/shop` → 200.
- Docs: `D-144` logged; `ui-inventory` bottom bar, guardrails register, `UI` audit entry above.

---

## Tune — wider Contact column (same day)

- Bridge review of the screenshot: Contact lines wrapped awkwardly at `1.3fr`.
- Rebalanced to `1.5fr 1fr 0.8fr 1.1fr 0.8fr 1.6fr` — Contact gains the room, Help/About/brand give a little each. Verified green.

---

## Tune — flexible link columns (same day)

- Bridge: link columns should take only the width they need; brand keeps the rest.
- Grid is now `1fr auto × 5` at `lg+` — each link column sizes to its content
  (long labels wrap if space ever runs tight, so nothing overflows), and the brand
  + newsletter block flexes into all remaining room. Verified green.
