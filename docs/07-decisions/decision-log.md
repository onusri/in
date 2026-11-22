# Decision Log

**Status:** LIVING — **append-only**
**Last updated:** 2026-11-20

The authoritative record of every meaningful decision. **Never edit or delete history.** To reverse a
decision, add a new entry that supersedes it and reference the old ID.

**Format:** `| ID | Date | Decision | Status | Rationale | Supersedes | Source |`
Status: `PROPOSED` · `CONFIRMED` · `REJECTED` · `SUPERSEDED`.
Source: link to the meeting note, ADR, or requirement that led to it.

---

## Log

| ID | Date | Decision | Status | Rationale | Supersedes | Source |
|---|---|---|---|---|---|---|
| D-001 | 2026-11-20 | Build on **Next.js + TypeScript + Tailwind + PostgreSQL** | CONFIRMED | SEO-critical commerce, RSC performance, client approved stack choice | — | Kickoff 2026-11-20; `ADR-0001` |
| D-002 | 2026-11-20 | Payments: **Razorpay (UPI/cards/netbanking) + Cash on Delivery**, India domestic | CONFIRMED | Client chose India Razorpay+COD option | — | Kickoff 2026-11-20 |
| D-003 | 2026-11-20 | **v1 scope includes** catalogue+cart+checkout, admin, accounts+wishlist+tracking, blog/lookbook/custom-design, size guides/variants | CONFIRMED | Client selected all options | — | `02-product/feature-scope.md` |
| D-004 | 2026-11-20 | Engagement is a **paid client project with a flexible timeline**; **documentation-first** — no application code until sign-off | CONFIRMED | Client wants senior-level pre-code planning | — | Kickoff 2026-11-20 |
| D-005 | 2026-11-20 | **Client supplies brand assets** (logo, palette, typography, photography); design direction set by them | CONFIRMED | Client chose "I'll supply brand assets" | — | Kickoff 2026-11-20 |
| D-006 | 2026-11-20 | Adopt this **documentation system** (numbered sections, append-only decision log, ADRs, dated meeting notes, client-safe `client/` folder) | CONFIRMED | Traceability for every decision/discussion | — | This session |
| D-007 | 2026-11-20 | Use **Prisma + Auth.js + Cloudinary + Resend + Vercel + Neon** as supporting stack | PROPOSED | Best fit; see `04-engineering/tech-stack.md` | — | `ADR-0001` |
| D-008 | 2026-11-20 | **Monolith** (single Next.js app, modular by domain); no separate backend/Redis in v1 | PROPOSED | Simplicity/operability for SMB; revisit at scale | — | `architecture.md` |
| D-009 | 2026-11-20 | **Custom admin panel** backed by Postgres; no third-party CMS | PROPOSED | Client wants direct control; avoids second system | — | `tech-stack.md` |
| D-010 | 2026-11-20 | **Auth via phone/email OTP** (passwordless-first) | PROPOSED | Indian market expectation; reduces friction | — | `requirements.md` FR-ACC-01 |
| D-011 | 2026-11-20 | Pricing proposal: Full v1 fixed **₹3.5L**, 40/30/30 milestones (internal) | PROPOSED | Client-facing proposal | — | `06-project/estimate.md` |
| D-012 | 2026-11-20 | **Hold code** — deliverables are plan + estimate + docs until deal confirmed | CONFIRMED | Client: "plan & estimate only" | — | Kickoff 2026-11-20 |
| D-013 | 2026-11-20 | Adopt a **security-first standing rule** for all work (design, code, docs, integrations, deploy); add `.gitignore` for deps/secrets/build output | CONFIRMED | Client: "our work must follow all security norms" | — | `04-engineering/security.md`; `08-meetings/2026-11-20-security-directive.md` |
| D-014 | 2026-11-20 | **No security debt:** security items are fixed immediately or raised as blocking questions — never deferred. Secret scanning enforced now (local pre-commit hook + CI workflow). | CONFIRMED | Client: "we dont need any pending security task ... always must in secure state" | — | `04-engineering/security.md`; `08-meetings/2026-11-20-security-directive.md` |
| D-015 | 2026-11-20 | **Account ownership (Q-007): client owns all production accounts and billing** (Vercel, Neon, Cloudinary, Razorpay, Resend, SMS); developer has delegated least-privilege access with MFA, revoked at handover | CONFIRMED | Best security & clean handover; client agreed | — | `01-discovery/open-questions.md` Q-007; `04-engineering/security.md` |
| D-016 | 2026-11-20 | **Product taxonomy (Q-001):** two product types — **Jewellery** (Necklaces, Earrings, Bangles, Rings, Sets) and **Outfits** (Sarees, Lehengas, Kurta Sets, Dupattas); 4–6 collections; **30–60 SKUs** at launch | CONFIRMED | Client chose the recommended two-type catalogue | — | `08-meetings/2026-11-20-discovery-answers.md` |
| D-017 | 2026-11-20 | **GST (Q-003): tax-inclusive display pricing with per-category rates/HSN from the client's CA**; rate table required before checkout build | CONFIRMED | Client chose tax-inclusive per-category | — | `08-meetings/2026-11-20-discovery-answers.md`; C-13 |
| D-018 | 2026-11-20 | **Shipping & COD (Q-004), Standard preset:** free shipping above ₹1,999, ₹99 flat below; pan-India; COD fee ₹49, COD cap ₹10,000; standard serviceable pincodes | CONFIRMED | Client chose the standard preset | — | `08-meetings/2026-11-20-discovery-answers.md`; C-14/C-15 |
| D-019 | 2026-11-20 | **Brand assets (Q-006):** client brand kit mostly ready **within ~2 weeks**; build on provisional tokens until final assets arrive | CONFIRMED | Client chose "mostly ready within 2 weeks" | — | `08-meetings/2026-11-20-discovery-answers.md` |
| D-020 | 2026-11-20 | **Markets (Q-002): India only, INR** for v1; international shipping/multi-currency deferred to v2 | CONFIRMED | Client chose India-only | — | `08-meetings/2026-11-20-discovery-answers.md` |
| D-021 | 2026-11-20 | **Language (Q-005): English only** for v1; i18n (Hindi/regional) deferred post-launch | CONFIRMED | Client chose English-only | — | `08-meetings/2026-11-20-discovery-answers.md` |
| D-022 | 2026-11-20 | **Domain (Q-008): no domain yet** — select and register a new domain, then configure DNS/TLS; developer assists | CONFIRMED | Client: no domain yet | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-023 | 2026-11-20 | **Returns (Q-009):** 7-day returns; size exchanges; custom/bespoke non-returnable; customer pays return unless defective | CONFIRMED | Client chose the recommended policy | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-024 | 2026-11-20 | **COD fraud (Q-010):** OTP confirmation, **₹10,000 COD cap**, prepayment above cap, block repeated cancellers | CONFIRMED | Client chose OTP + cap | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-025 | 2026-11-20 | **Courier (Q-011): Shiprocket** — COD remittance + tracking API; manual AWB entry as fallback | CONFIRMED | Client chose Shiprocket | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-026 | 2026-11-20 | **OTP provider (Q-012): MSG91** (DLT registration); email-OTP fallback | CONFIRMED | Client chose MSG91 | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-027 | 2026-11-20 | **Made-to-order (Q-013):** mix of ready-to-ship and made-to-order; show per-product lead time | CONFIRMED | Client chose mixed model | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-028 | 2026-11-20 | **Legal pages (Q-015):** developer drafts Privacy/T&C/Shipping-Returns; client approves with CA/legal and supplies business details | CONFIRMED | Client chose draft-and-approve | — | `08-meetings/2026-11-20-discovery-answers-round2.md` |
| D-029 | 2026-11-20 | **Proposal & scope APPROVED; code on hold** until the brand kit (C-18) and content arrive. Phase 1 (Foundation) starts on client go-ahead after assets. | CONFIRMED | Client chose "Approve, but hold code" | — | `08-meetings/2026-11-20-signoff-hold.md` |
| D-030 | 2026-11-20 | **Stack re-confirmed after architecture review:** stay **Next.js full-stack (TypeScript)**. Rejected: raw-PHP frontend + Laravel backend split, Laravel full-stack, and from-scratch PHP. | CONFIRMED | Long-term maintainers are a **JS/TS team**; SEO/performance plus one language/deployable. Re-affirms `D-001`/`ADR-0001` | — | `08-meetings/2026-11-20-architecture-stack-review.md` |
| D-031 | 2026-11-20 | **Config-first:** no hardcoded business settings — **code defaults + DB overrides**, admin-editable; secrets/infra stay in env; admin edits values, not algorithms | CONFIRMED | Client: "no hardcoded setting as much as possible; full admin capability with default settings" | — | `04-engineering/configuration.md`; `08-meetings/2026-11-20-config-first-settings.md` |
| D-032 | 2026-11-20 | **Admin editability scope: pragmatic broad** — all business settings, content, homepage sections/menus/banners, pages/legal, SEO, feature flags editable; **no visual page builder** (layout stays in code) | CONFIRMED | Client chose pragmatic broad over maximal/ core-only | — | `04-engineering/configuration.md` |
| D-033 | 2026-11-20 | **Hosting: Vercel + Neon** as the recommended default — **not a lock-in**. App is standard Next.js + Postgres; portable to any Node.js host + managed Postgres. | CONFIRMED | Least ops/best Next.js support; client confirmed. Hosting portion of `D-007` | — | `08-meetings/2026-11-20-hosting-database.md` |
| D-034 | 2026-11-20 | **Database: PostgreSQL** standard (Prisma, JSONB, trigram search). MySQL/MariaDB not used in v1. | CONFIRMED | Feature fit and portability; client agreed | — | `08-meetings/2026-11-20-hosting-database.md` |
| D-035 | 2026-11-20 | **Image CDN: ImageKit** (replaces Cloudinary) — cost-effective transforms/bandwidth, simple DX; media kept behind an adapter. Supersedes the media portion of `D-007`. | CONFIRMED | Client chose ImageKit over Cloudinary (cost/simplicity); no code written yet | — | `08-meetings/2026-11-20-image-cdn-imagekit.md` |
| D-036 | 2026-11-20 | **Email: Zoho Mail (business inbox) + Zoho ZeptoMail (transactional)**; **drop Resend**. | CONFIRMED | Client preferred one Zoho vendor family; ZeptoMail covers transactional email | — | `08-meetings/2026-11-20-email-sentry.md` |
| D-037 | 2026-11-20 | **Sentry retained** for error/performance monitoring. | CONFIRMED | Client chose to keep Sentry | — | `08-meetings/2026-11-20-email-sentry.md` |
| D-038 | 2026-11-20 | **Information architecture / navigation APPROVED** — Shop (Jewellery, Outfits, Collections), Custom Design, Lookbook, Blog, About, Contact; footer help/legal/social/newsletter. | CONFIRMED | Client approved proposed IA | — | `08-meetings/2026-11-20-concept-ia.md` |
| D-039 | 2026-11-20 | **Homepage composition APPROVED** — announcement → hero → featured collections → new arrivals → best sellers → brand story → custom-design CTA → lookbook → newsletter → footer. | CONFIRMED | Client approved proposed order | — | `08-meetings/2026-11-20-concept-ia.md` |
| D-040 | 2026-11-20 | **Variant model: normalised options** — `ProductOption` → `ProductOptionValue` → `VariantOptionValue`. Flexible per product type; filterable; no schema change for new attributes. | CONFIRMED | Client chose normalised over fixed columns/JSON | — | `08-meetings/2026-11-20-data-model-project-structure.md` |
| D-041 | 2026-11-20 | **Inventory: separate `Inventory` table** per variant (quantity, reserved, lowStockThreshold). | CONFIRMED | Client chose separate table over fields on variant | — | `08-meetings/2026-11-20-data-model-project-structure.md` |
| D-042 | 2026-11-20 | **Returns (v1): admin-managed** order statuses + refunds; no self-service return entity/portal. | CONFIRMED | Matches scope; client agreed | — | `08-meetings/2026-11-20-data-model-project-structure.md` |
| D-043 | 2026-11-20 | **Project structure: feature-based + route groups** (`src/app` route groups, `src/features` domains). | CONFIRMED | Client chose feature-based over layer-based/hybrid | — | `08-meetings/2026-11-20-data-model-project-structure.md` |
| D-044 | 2026-11-20 | **Visual direction: "Heirloom Modern"** — warm ivory, deep maroon, antique gold; heritage with modern restraint. Provisional; primitives swap on brand kit. | CONFIRMED | Client chose heirloom modern | — | `08-meetings/2026-11-20-design-language.md` |
| D-045 | 2026-11-20 | **Typography: serif display + sans body** (provisional Fraunces/Cormorant + Inter/DM Sans). | CONFIRMED | Client chose the serif+sans pairing | — | `08-meetings/2026-11-20-design-language.md` |
| D-046 | 2026-11-20 | **Layout density: editorial & airy** — generous whitespace, larger imagery, 2/3/4 grid. | CONFIRMED | Client chose editorial/airy | — | `08-meetings/2026-11-20-design-language.md` |
| D-047 | 2026-11-20 | **Typography: self-hosted local font files** (`.woff2` via `next/font/local`); no external font CDN/Google Fonts; subset, preload, licence included | CONFIRMED | Client: must use local font files, not browser/external dependencies | — | `08-meetings/2026-11-20-local-fonts.md` |
| D-048 | 2026-11-20 | **Payments: Razorpay only for v1, behind a `PaymentProvider` adapter**; Cashfree deferred. No auto-routing/multi-gateway. | CONFIRMED | Client chose one gateway + adapter over dual/smart-routing | — | `04-engineering/checkout-payment-flow.md`; `08-meetings/2026-11-20-checkout-payment.md` |
| D-049 | 2026-11-20 | **Brand colours: olive `#151E0D` + red `#ED090C`** (client banners); derived modern scales. Olive = identity/ground; refined red `#B90D16` = actions; bright red = highlights. Accessible variants; supersedes colour values in `D-044`. | CONFIRMED | Client supplied colours; asked for modern/best variants | — | `03-design/brand-guidelines.md`; `08-meetings/2026-11-20-brand-colours.md` |
| D-050 | 2026-11-21 | **Brand logo received** (`client/Onusri-logo.png` wordmark; `client/Onusri.png` lockup). Need SVG variants, dark/olive wordmark, icon-only/favicon, and font licence. | CONFIRMED | Client supplied the logo; production needs vector variants | — | `03-design/brand-guidelines.md`; `08-meetings/2026-11-21-brand-asset-review.md` |
| D-051 | 2026-11-21 | **Add restrained brass accent** (`#B08D57`, soft `#D9C39A`) for fine details; not CTAs or body text. | CONFIRMED | Logo's gold harmonised with UI | — | `03-design/brand-guidelines.md`; `03-design/design-language.md` |
| D-052 | 2026-11-21 | **Display font: Bodoni Moda** (Didone) to match the wordmark; self-hosted (`D-047`); body Inter/DM Sans. | CONFIRMED | Closest free match to the wordmark serif | — | `03-design/design-language.md` |
| D-053 | 2026-11-21 | **Favicon set received** (`client/favicon/`: `.ico`, `96.png`, `.svg`). The SVG is a ~563KB raster-wrapped file (not true vector) — use ICO/PNG; need a simplified small-size mark + full icon sizes. | CONFIRMED | Assets received; technical assessment | — | `03-design/brand-assets.md`; `08-meetings/2026-11-21-favicon-review.md` |
| D-054 | 2026-11-21 | **Simplified favicon: monogram "O"** for 16–32px; ornate icon retained for 96px+/social. | CONFIRMED | Client chose the simplified mark | — | `03-design/brand-assets.md` |
| D-055 | 2026-11-21 | **SVG wordmark received** (`client/Onusri-logo.svg`) — auto-traced (VTracer), olive background. Derived transparent **mono (`currentColor`), olive, white** variants with `viewBox`. Prefer original designer vector. | CONFIRMED | Client supplied SVG; derived clean variants for theming | — | `03-design/brand-assets.md`; `08-meetings/2026-11-21-svg-wordmark.md` |
| D-056 | 2026-11-21 | **Display font: Cinzel Decorative** (client brand font; SIL OFL, free) for wordmark/hero/short display; body **Inter**; self-hosted (`D-047`). Supersedes `D-052` (Bodoni Moda). | CONFIRMED | Client named the brand font; it is free/OFL | — | `03-design/brand-guidelines.md`; `08-meetings/2026-11-21-font-and-assets.md` |
| D-057 | 2026-11-21 | **Derived brand assets generated** from the supplied logo: transparent wordmark variants; icon 96/180/192/512; monogram favicon 16/32/48/96/180 + valid ICO; OG 1200×630; webmanifest. Designer original still preferred. | CONFIRMED | Client asked us to derive required assets | — | `03-design/brand-assets.md`; `08-meetings/2026-11-21-font-and-assets.md` |
| D-058 | 2026-11-21 | **Phase 1 Foundation STARTED** — build with seed data and placeholders; photography, SKU data, size charts, GST table, domain deferred to later phases. Client creates Neon; local commits allowed (no push). | CONFIRMED | Client approved starting Phase 1; photography not a Foundation blocker | — | `08-meetings/2026-11-21-phase1-kickoff.md` |
| D-059 | 2026-11-22 | **Neon Postgres connected:** project `onusri-ecommerce` (PG 18, aws-ap-southeast-1, branch `production`); `neon deploy` pulled env to `.env.local`; Prisma pooled `DATABASE_URL` + direct `DIRECT_URL`; migration applied; seed verified; `/api/health` DB up. | CONFIRMED | Phase 1 database provisioned and verified end-to-end | — | `08-meetings/2026-11-22-neon-setup.md` |
| D-060 | 2026-11-22 | **Infrastructure provisioning policy:** developer installs CLIs/scaffolds integrations and provisions where authorized; asks the client only for account ownership/browser auth/KYC/DNS/secrets; secrets stay in `.env.local`/Vercel; Docker not required (Neon is the DB). | CONFIRMED | Client: "when need them ... do urself ... and ask me when need" | — | `06-project/infrastructure-status.md`; `08-meetings/2026-11-22-infrastructure-plan.md` |
| D-061 | 2026-11-22 | **Auth scaffold:** Auth.js v5 JWT sessions + Credentials dev-OTP (non-production only); server-side guards for `/account` and `/admin`; real MSG91/email OTP pending Phase 3. | CONFIRMED | Unblock authenticated routes without external OTP yet | — | `04-engineering/security.md`; `08-meetings/2026-11-22-auth-ui-scaffold.md` |
| D-062 | 2026-11-22 | **UI primitives:** Button, Input, Label, Card, Badge built on semantic tokens; no Radix dependency yet. | CONFIRMED | Foundation UI needs consistent components | — | `08-meetings/2026-11-22-auth-ui-scaffold.md` |
| D-063 | 2026-11-22 | **Phase 2 catalogue built** — home, PLP, PDP, collections, variants, size guide, price sort/filter, Product JSON-LD; **8 seeded products**; **CC0/PDM placeholder images** for visual testing only; add-to-cart is preview-only until Phase 3. | CONFIRMED | Start visual catalogue before client photography | — | `03-design/image-credits.md`; `08-meetings/2026-11-22-catalogue.md` |
| D-064 | 2026-11-22 | **Cart built:** guest cart via opaque httpOnly token cookie (30 days), server-authoritative prices/stock, add/update/remove server actions, cart page + header count; checkout is next. | CONFIRMED | Phase 3 commerce core starts with a trustworthy cart | — | `04-engineering/security.md`; `08-meetings/2026-11-22-cart.md` |
| D-065 | 2026-11-22 | **COD checkout built:** address + pincode quote, server-authoritative shipping/GST/COD fee, idempotent order creation (`checkoutKey`), transactional stock decrement with row lock, order confirmation page (`noindex`). Razorpay pending KYC. | CONFIRMED | Complete a real order path before online payments | — | `04-engineering/checkout-payment-flow.md`; `08-meetings/2026-11-22-checkout-cod.md` |
| D-066 | 2026-11-22 | **OTP-first auth UX:** sign-in and sign-up are the same flow; the first verified OTP creates/returns a `Customer`. No separate signup form or passwords. Dev scaffold now creates a real Customer; production OTP pending. | CONFIRMED | Remove sign-up/sign-in confusion while keeping OTP-first auth | — | `04-engineering/security.md`; `08-meetings/2026-11-22-otp-signup.md` |
| D-067 | 2026-11-22 | **Admin order management built:** RBAC-guarded `/admin` dashboard, order list/filter/search, order detail, status machine (confirm/pack/ship/deliver/cancel), shipment capture, COD marked paid on delivery, restock on cancel for CONFIRMED/PACKED, audit events, packing slip. | CONFIRMED | Owner must operate COD orders without developer help | — | `04-engineering/security.md`; `08-meetings/2026-11-22-admin-orders.md` |

---

## Pending decisions (not yet made)

Tracked but not logged as decisions until resolved. Drive from `01-discovery/open-questions.md`.

| Candidate | Blocked by | Notes |
|---|---|---|
| Phase 1 kickoff (code start) | C-18 (brand kit) + client go-ahead | Scope approved (`D-029`); held until assets |
| GST rate/HSN table (actual numbers) | C-13 / Q-003 | Approach fixed (`D-017`); numbers needed |
| Domain selection/registration | Q-008 / C-02 | No domain yet (`D-022`); needed before launch |

## Conventions reminder

- One decision per row where possible; multi-part choices get sub-IDs (`D-010a`).
- Log within the same session the decision is made — this is a non-negotiable.
