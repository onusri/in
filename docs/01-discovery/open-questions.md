# Open Questions

**Status:** OPEN (living document)
**Last updated:** 2026-11-23

Status values: `OPEN` · `ANSWERED` · `BLOCKING` (stops work) · `DEFERRED`.
Owner is who must answer. When answered, record the answer inline and also log the
resulting decision in `docs/07-decisions/decision-log.md`.

| ID | Question | Owner | Blocks | Status |
|---|---|---|---|---|
| Q-001 | What is the exact product taxonomy (categories, collections) and approximate SKU count at launch? | Client | Catalogue, data model, filters | ANSWERED (refined by `D-085`) |
| Q-002 | Domestic India only, or international shipping too? Which currencies? | Client | Checkout, pricing, tax | ANSWERED |
| Q-003 | GST rates per product category (jewellery vs apparel; HSN codes)? | Client / CA | Invoicing, checkout totals | ANSWERED (approach); rate table TBD |
| Q-004 | Shipping rates, zones, delivery SLAs, and COD serviceable pincodes? | Client | Checkout, fulfilment | ANSWERED (COD dropped, pan-India `D-109`/`D-110`) |
| Q-005 | English-only v1, or is Hindi/regional needed? | Client | i18n architecture | ANSWERED |
| Q-006 | Are brand logo, palette, typography, and product photography ready? If not, when? | Client | Design system, launch | ANSWERED |
| Q-007 | Who owns/creates hosting, DB, ImageKit, Razorpay, email accounts? | Client | Deployment, go-live | ANSWERED |
| Q-008 | Is there an existing domain and existing site/content to migrate? | Client | DNS, redirects, SEO | ANSWERED |
| Q-009 | Returns/exchange policy and who manages returns operationally? | Client | Policy pages, order flow | ANSWERED |
| Q-010 | COD fraud policy: OTP confirmation? Order value cap? Advance payment for high-value items? | Client | Checkout rules | ANSWERED (COD dropped `D-109`) |
| Q-011 | Which shipping/courier integration (Delhivery, Shiprocket, Bluedart) or manual? | Client | Integrations | ANSWERED |
| Q-012 | Phone OTP provider preference (MSG91, Twilio, other)? | Client/Dev | Auth, SMS cost | ANSWERED |
| Q-013 | Do products need made-to-order / lead-time handling (bespoke + ready-to-ship)? | Client | Inventory model | ANSWERED |
| Q-014 | Review moderation: pre-moderate or auto-publish? | Client | Admin, reviews | DEFERRED (post-v1) |
| Q-015 | Legal pages needed: privacy, T&C, shipping/returns, contact — client-provided or drafted? | Client | Launch compliance | ANSWERED |
| Q-016 | Is Onusri an Assamese jewellery brand only, or should the site also include outfits (sarees, lehengas, kurta sets, dupattas) as planned in `D-016`? Public profiles describe a jewellery store. | Client | Catalogue taxonomy, homepage, copy, photography brief | ANSWERED (`D-085`, refined by `D-103` — jewellery only) |
| Q-017 | Confirm the public brand details before publishing: brand spelling (Axomiya/Akhomiya), phone numbers, store address/hours, email, Instagram profile, WhatsApp, and the wedding-season promotion (through 27 Nov 2026). | Client | Contact/footer/social links, promo content, structured data | ANSWERED |

---

## Notes

> The resolutions below are historical; the **Corrections — 2026-11-23** block at the end supersedes
> the shipping and COD items.

- **Resolved — round 1, 2026-11-20** (`08-meetings/2026-11-20-discovery-answers.md`):
  - `Q-001` → initially two product types (**Jewellery** + **Outfits**), 30–60 SKUs; **refined
    2026-11-22** to Assamese jewellery + Mekhela Sador (`D-085`).
  - `Q-002` → **India only, INR**; launch region refined to Assam + Northeast (`D-086`); international deferred (`D-020`).
  - `Q-003` → **tax-inclusive**, **per-category rates from CA** (`D-017`).
  - `Q-004` → **Standard** shipping/COD preset; launch region Assam + Northeast (`D-086`, `D-018`).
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
- **Brand answers — 2026-11-22** (`08-meetings/2026-11-22-brand-client-answers.md`):
  - `Q-016` → Assamese jewellery + **Mekhela Sador/bridal outfits**; no sarees/lehengas (`D-085`).
  - `Q-017` → contact/social/hours/promo confirmed; no public email; Facebook only; photography
    placeholders (`D-088`).
  - Brand identity/voice (`D-084`), shipping **Assam + Northeast** (`D-086`), and the 10% bridal
    promotion through 27 Nov 2026 (`D-087`) were also confirmed.
- **Corrections — 2026-11-23** (`08-meetings/2026-11-23-jewellery-only-brand-name.md`):
  - Range is **jewellery only**; Mekhela Sador/bridal outfits removed (`D-103`).
  - Full name is **ONUSRI Axomiya Gohona**, short name **ONUSRI**; no "ONUSREI" (`D-104`).
- **Commerce corrections — 2026-11-23** (`08-meetings/2026-11-23-cod-removal-pan-india.md`):
  - **COD is removed entirely**; Razorpay-only, checkout paused until Razorpay (`D-109`).
  - Shipping is **pan-India**, not Assam/Northeast-only (`D-110`).
- Assumptions made in the meantime are recorded in `docs/01-discovery/requirements.md` →
  *Assumptions*. If an assumption is later invalidated, it is logged as a decision.
