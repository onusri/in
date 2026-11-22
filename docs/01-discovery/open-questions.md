# Open Questions

**Status:** OPEN (living document)
**Last updated:** 2026-11-20

Status values: `OPEN` · `ANSWERED` · `BLOCKING` (stops work) · `DEFERRED`.
Owner is who must answer. When answered, record the answer inline and also log the
resulting decision in `docs/07-decisions/decision-log.md`.

| ID | Question | Owner | Blocks | Status |
|---|---|---|---|---|
| Q-001 | What is the exact product taxonomy (categories, collections) and approximate SKU count at launch? | Client | Catalogue, data model, filters | ANSWERED |
| Q-002 | Domestic India only, or international shipping too? Which currencies? | Client | Checkout, pricing, tax | ANSWERED |
| Q-003 | GST rates per product category (jewellery vs apparel; HSN codes)? | Client / CA | Invoicing, checkout totals | ANSWERED (approach); rate table TBD |
| Q-004 | Shipping rates, zones, delivery SLAs, and COD serviceable pincodes? | Client | Checkout, fulfilment | ANSWERED |
| Q-005 | English-only v1, or is Hindi/regional needed? | Client | i18n architecture | ANSWERED |
| Q-006 | Are brand logo, palette, typography, and product photography ready? If not, when? | Client | Design system, launch | ANSWERED |
| Q-007 | Who owns/creates hosting, DB, ImageKit, Razorpay, email accounts? | Client | Deployment, go-live | ANSWERED |
| Q-008 | Is there an existing domain and existing site/content to migrate? | Client | DNS, redirects, SEO | ANSWERED |
| Q-009 | Returns/exchange policy and who manages returns operationally? | Client | Policy pages, order flow | ANSWERED |
| Q-010 | COD fraud policy: OTP confirmation? Order value cap? Advance payment for high-value items? | Client | Checkout rules | ANSWERED |
| Q-011 | Which shipping/courier integration (Delhivery, Shiprocket, Bluedart) or manual? | Client | Integrations | ANSWERED |
| Q-012 | Phone OTP provider preference (MSG91, Twilio, other)? | Client/Dev | Auth, SMS cost | ANSWERED |
| Q-013 | Do products need made-to-order / lead-time handling (bespoke + ready-to-ship)? | Client | Inventory model | ANSWERED |
| Q-014 | Review moderation: pre-moderate or auto-publish? | Client | Admin, reviews | DEFERRED (post-v1) |
| Q-015 | Legal pages needed: privacy, T&C, shipping/returns, contact — client-provided or drafted? | Client | Launch compliance | ANSWERED |

---

## Notes

- **Resolved — round 1, 2026-11-20** (`08-meetings/2026-11-20-discovery-answers.md`):
  - `Q-001` → two product types (**Jewellery** + **Outfits**), 30–60 SKUs, 4–6 collections (`D-016`).
  - `Q-002` → **India only, INR**; international deferred (`D-020`).
  - `Q-003` → **tax-inclusive**, **per-category rates from CA** (`D-017`).
  - `Q-004` → **Standard** shipping/COD preset (`D-018`).
  - `Q-005` → **English only**; i18n deferred (`D-021`).
  - `Q-006` → brand kit **~2 weeks** (`D-019`).
  - `Q-007` → **client owns accounts**, developer delegated access (`D-015`).
- **Resolved — round 2, 2026-11-20** (`08-meetings/2026-11-20-discovery-answers-round2.md`):
  - `Q-008` → **no domain yet**; register new (`D-022`).
  - `Q-009` → **7-day returns + size exchange**; bespoke non-returnable (`D-023`).
  - `Q-010` → **COD: OTP + ₹10,000 cap**, prepay above cap (`D-024`).
  - `Q-011` → **Shiprocket** (`D-025`).
  - `Q-012` → **MSG91** + DLT (`D-026`).
  - `Q-013` → **mix ready-to-ship + made-to-order** with lead times (`D-027`).
  - `Q-015` → **developer drafts legal**, client approves (`D-028`).
- **Remaining before launch are client deliverables, not decisions:** domain registration (C-02),
  GST/HSN table (C-13), SKU data (C-08), photography (C-09), size charts (C-10), brand kit (C-18),
  Shiprocket + MSG91 accounts (C-17/C-05).
- Only `Q-014` remains intentionally **DEFERRED** (review moderation, post-v1).
- Assumptions made in the meantime are recorded in `docs/01-discovery/requirements.md` →
  *Assumptions*. If an assumption is later invalidated, it is logged as a decision.
