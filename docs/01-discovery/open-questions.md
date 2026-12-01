# Open Questions

**Status:** OPEN (living document)
**Last updated:** 2026-11-30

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
| Q-018 | Support operations: grievance officer name/designation/contact, confirm public support hours, support mailbox/alias use, ticket retention period, and legal sign-off on response targets (Consumer Protection (E-Commerce) Rules, 2020) | Client / legal | Launch compliance, support pages | OPEN |
| Q-019 | Social feed: does the client plan an Instagram professional account (who owns it), and is an Instagram feed on a dedicated page wanted? | Client / bridge | Social links, content scope, privacy | OPEN (recommendation: defer; `08-meetings/2026-11-24-instagram-feed.md`) |
| Q-020 | Notification operations: Firebase project creation/ownership, quiet-hours defaults, guest token retention, admin approval for marketing pushes, DPDP/privacy review of consent copy | Client / legal | v1.1 build | OPEN |
| Q-021 | Auth production hardening: real OTP send/verify (MSG91/email), password-reset rate limits, JWT-session revocation on password reset, and the policy for changing verified identifiers | Client / Dev | Before OTP goes live | OPEN |
| Q-022 | Account identity linking: a customer using both email and phone can create two separate accounts; define verification and merge policy | Client / Dev | Account consolidation, support | OPEN |
| Q-023 | Monitoring: approve external uptime vendor, choose free email-only vs paid phone/SMS/on-call tier, confirm alert recipients/on-call owner and client-owned accounts | Client / bridge | Production monitoring, launch readiness | ANSWERED (Sentry-only free, `D-160`; account/alias `C-26`) |
| Q-024 | Prisma 6 CLI dev-dependency advisories (`deepmerge-ts` stack exhaustion GHSA-ggr8-5vv4-36mx, `effect` ReDoS GHSA-7589-6fvf-x4pw; 4 high via `@prisma/config`): approve a Prisma 7 upgrade session (breaking major) or document an accepted dev-only risk with compensating controls. Dev/build-time only — not in the production runtime bundle. | Dev / bridge | Dependency upgrade decision (`D-014` no-security-debt) | ANSWERED (`D-166`: Prisma 7 + `effect` override; `npm audit` 0) |
| Q-025 | Staff account management — build admin UI to create/deactivate `AdminUser` (owner + staff roles)? Currently only seed creates admins; owner can't onboard support staff without developer help | Client / bridge | Support staffing (`C-24`), handover, launch | ANSWERED (`D-176`) — owner-only `/admin/staff`, OTP-first, no passwords |
| Q-026 | Order/invoice numbering — customer-facing order reference format + **GST invoice number series** (sequential? state-wise? fiscal-year reset? prefix like ONUSRI/26-27/0001) from client's CA; schema columns exist with no generation code | Client / CA + Dev | Razorpay checkout build, invoicing, admin search | OPEN |
| Q-027 | DPDP data-rights mechanism — account deletion request flow, purge of `deletedAt` rows + cart/challenge/bucket cleanup, ticket + newsletter retention periods; pairs with `Q-018` retention answer | Client / legal + Dev | Privacy policy accuracy, launch compliance | OPEN |
| Q-028 | Preview DB isolation — every preview deploy runs `prisma migrate deploy` against the **production Neon branch** (`deployment.md` promised ephemeral branches). Choose: branch-per-preview setup, split build commands (migrate only on production), or accept additive-first | Dev / bridge | Safe routine deploys, `D-165` pipeline | ANSWERED (`D-177`) — Neon-Managed integration branch-per-preview chosen; install pending (`C-28`), previews fail closed until connected |
| Q-029 | Slug-rename URL policy — admin slug edits silently 404 old URLs; choose: runtime redirect/alias table, auto-redirect on rename, or keep manual + rename-freeze rule (ISR + sitemap raise SEO stakes) | Bridge / Dev | SEO durability, owner self-service | OPEN |
| Q-030 | Launch scale plan — Neon plan tier (PITR window, autoscaling, connection limits), pg pool sizing per serverless instance vs pooler cap, and a load test for NFR-SCALE-01 (10× festive spike) before the bridal season | Client (billing) / Dev | Festive traffic launch gate, `R-020` | OPEN |

---

## Notes

- **Resolved — 2026-11-30** (`08-meetings/2026-11-30-staff-accounts.md`):
  - `Q-025` → owner-only staff management built (`D-176`): create/deactivate/role change, OTP-first
    (no password UI), immediate access revocation; client still nominates staff for training (`C-24`).
  - `Q-028` → Neon-Managed Vercel integration branch-per-preview chosen (`D-177`); fail-closed guard
    shipped, manual install pending (`C-28`).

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
- **Domain — 2026-11-24** (`08-meetings/2026-11-24-domain-registrar.md`) + **2026-11-29 change** (`08-meetings/2026-11-29-domain-registrar-change.md`):
   - `onusri.in` is the fixed domain; **purchased at WordPress.com** in the client's own account (`D-162b`, supersedes GoDaddy plan in `D-130`); Vercel
     cannot sell `.in`. DNS connection to Vercel remains (`C-02`).
- **Customer support — 2026-11-24** (`08-meetings/2026-11-24-customer-support.md`):
  - In-house support inbox + help centre are **v1 Must**, staffed by the client team (`D-131`).
  - `Q-018` remains open for grievance-officer details, retention and legal sign-off.
- **Instagram feed — 2026-11-24** (`08-meetings/2026-11-24-instagram-feed.md`):
  - Client has no Instagram (`D-088`); the old Basic Display API retired 4 Dec 2024. Recommendation:
    defer; link + curated Lookbook content first, official API feed post-launch at most. No scope
    change (`Q-019`).
- **Browser notifications - 2026-11-24** (`08-meetings/2026-11-24-browser-notifications.md`):
  - Firebase Cloud Messaging push is **v1.1, after launch** (`D-143b`), consent-first, guests + accounts.
  - `Q-020` remains open for Firebase project details, quiet hours, retention, campaign approval and
    privacy review.
- **Account profile + password - 2026-11-25** (`08-meetings/2026-11-25-account-profile-password.md`):
  - Profile completion + optional password auth built (`D-145`); OTP send remains the dev scaffold.
  - `Q-021` tracks production auth hardening before OTP goes live.
- **OTP request/verify - 2026-11-25** (`08-meetings/2026-11-25-otp-request-flow.md`):
  - Two-step send/verify with hashed, expiring, single-use challenges (`D-147`).
  - Production delivery still pending (`C-05`); per-IP limits and session revocation remain in `Q-021`.
- **Existing identifier - 2026-11-25** (`08-meetings/2026-11-25-existing-account.md`):
  - Existing email/phone signs into the same account with a visible notice; no duplicate (`D-148`).
  - Email and phone are not linked yet (`Q-022`).
- **Uptime monitoring - 2026-11-25** (`08-meetings/2026-11-25-uptime-monitoring-plan.md`):
  - Sentry-only free tier chosen (`D-160`); UptimeRobot free rejected (one contact, 5-min checks).
  - Sentry account + shared `ops@` email alias tracked as `C-26`; email-only at launch.
- **Gap closure - 2026-11-30** (`08-meetings/2026-11-30-technical-gap-analysis.md`):
  - `Q-024` answered: Prisma 7 + `effect@3.22.5` override, audit clean (`D-166`).
  - `Q-021` per-IP limits done (`D-168`): OTP send, password sign-in, support intake. Remaining:
    real OTP delivery (`C-05`), JWT revocation on password reset, verified-identifier change policy.
- Assumptions made in the meantime are recorded in `docs/01-discovery/requirements.md` →
  *Assumptions*. If an assumption is later invalidated, it is logged as a decision.
