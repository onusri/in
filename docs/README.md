# Onusri Documentation

This folder is the **single source of truth** for everything before code. It is organised
so a future contributor (or future you) can reconstruct *why* every decision was made.

**Start here for the product overview:** [`02-product/website-concept-and-modules.md`](02-product/website-concept-and-modules.md).

## How this documentation works

### Numbered sections
Folders are numbered in reading order. Numbers are stable — do not renumber once shared.

| # | Section | Answers the question |
|---|---|---|
| 01 | Discovery | What does the client actually want? |
| 02 | Product | What are we building and for whom? |
| 03 | Design | How should it look, feel, and read? |
| 04 | Engineering | How is it built and maintained? |
| 05 | Operations | How does it run in production? |
| 06 | Project | When, how much, and what could go wrong? |
| 07 | Decisions | What did we decide, when, and why? |
| 08 | Meetings | What was discussed, by whom, on what date? |

### The decision log is append-only
`07-decisions/decision-log.md` is the authoritative record. Never edit history — add a new
entry that supersedes an old one and cite the old ID.

### Architecture Decision Records (ADRs)
Large, hard-to-reverse technical choices get their own ADR file: `07-decisions/ADR-NNNN-title.md`.
Use `07-decisions/adr-template.md`.

### Meeting notes
One file per meeting, named `YYYY-MM-DD-short-topic.md`, placed in `08-meetings/`.
Capture: attendees, decisions made, action items with owners, and open questions.

### Status markers
Use these consistently at the top of any document:

- `DRAFT` — being written, not agreed
- `PROPOSED` — ready for review/decision
- `CONFIRMED` — agreed and signed off (link the decision ID)
- `SUPERSEDED` — replaced (link the superseding decision)
- `OPEN` — blocked on a question (link the question in `01-discovery/open-questions.md`)

### Question IDs and requirement IDs
- Questions: `Q-001`, `Q-002`, … in `01-discovery/open-questions.md`
- Requirements: `FR-<AREA>-NN` (functional), `NFR-<AREA>-NN` (non-functional) in `01-discovery/requirements.md`
- Decisions: `D-001`, … in `07-decisions/decision-log.md`
- Risks: `R-001`, … in `06-project/risks.md`

### Writing rules
- Prefer Markdown for living docs; plain `.txt` only for raw, unedited input (e.g. client email dumps).
- Date every document change in the decision log, not inline.
- Keep estimates and internal risk commentary out of `client/`.
- If two docs disagree, the **decision log wins**; fix the stale doc the same day.
- Any UI work follows `03-design/ui-guardrails.md` (tokens, states, 44px targets, canonical patterns).

## Current state of the project

- Phase: **Phase 4 — Admin in progress** (`D-067`)
- Brand: **ONUSRI** (full name **ONUSRI Axomiya Gohona**) — **Assamese jewellery only**; no Mekhela
  Sador or outfits; brand audience is bridal-led Assam/Northeast; **delivery across India**; metal
  palette is **gold and silver tones** (`D-084`–`D-090`, `D-103`/`D-104`, `D-110`/`D-120`)
- Code: **started** (Next.js scaffold); photography/SKU/GST deferred
- Database: **Neon Postgres 18 connected + seeded** (`D-059`)
- Infra: **Neon ✅; GitHub ✅ (`onusri/in`, `master`); Vercel ✅ (project `in`; prod `https://in-onusriit-4873.vercel.app/`; env `DATABASE_URL`/`DIRECT_URL`/`AUTH_SECRET` in Preview+Production)**; custom domain pending (see `06-project/infrastructure-status.md`)
- Auth: **OTP sign-in/sign-up merged** (`D-066`); **optional password added** (`D-145`); **dedicated OTP-only register** (`D-146`); **two-step send/verify OTP challenges** (`D-147`); **existing identifiers sign in with a notice, no duplicate** (`D-148`); dev OTP scaffold; real MSG91/email OTP pending
- Catalogue: **Phase 2 core built** — PLP, PDP, collections, variants, placeholder images; **Assamese
  jewellery-only** sample catalogue and taxonomy (`D-089`/`D-103`); real SKU data/photography pending
- Brand copy: **Assamese jewellery storefront copy + client hero** live (`D-089`); full name
  ONUSRI Axomiya Gohona, short ONUSRI (`D-104`); legal/client review pending
- Cart: **built** — server-authoritative guest cart, stock checks, header count (`D-064`)
- Checkout: **paused until Razorpay** — COD removed entirely (`D-109`); cart/quote logic retained; Razorpay next
- Admin: **orders, products/inventory, collections, categories, size guides, settings built** — dashboard, order flow, product/variant/stock editor, collection editor (hero/schedule/archive), category editor with SEO/sort/archive guard, size-guide grid editor, settings hub with audit/restore and announcement auto-expiry (`D-067`/`D-072`/`D-105`-`D-108`), **owner-only staff accounts** (`D-176`); storefront navigation reads the same categories/collections; coupons and content next
- Accounts: **orders/tracking, wishlist, addresses, profile + optional password built** (`D-068`/`D-070`/`D-145`); profile completion prompt and checkout name gate
- Support: **phases 2–3 built** — dedicated `/support` hub (guest + signed-in intake, order link, private guest link, account history/replies; `D-155`); admin inbox at `/admin/support` with filters, threaded public/internal replies, status/priority/assignment controls (`D-175`); owner-only staff account management (`D-176`); help centre, email, attachments/SLA/canned replies pending (`D-131`; `05-operations/support.md`)
- Notifications: **planned for v1.1** - consent-first browser push via Firebase Cloud Messaging for stock/offer/order updates (`D-143b`; `05-operations/notifications.md`)
- Search: **built** — header search icon morphs the header into the search form (`D-080`), keyword results, noindex (`D-069`)
- UI/UX: **workstream active** — design tokens, primitives, a11y nav, mobile filter sheet,
  sticky PDP CTA, loading/empty/error states; rules: `03-design/ui-guardrails.md`
  (`D-074`/`D-075`/`D-076`; `03-design/ui-audit.md`)
- SEO: **foundations built** - sitemap, robots, canonicals, noindex hygiene (`D-073`); GSC/Bing + analytics pending
- Performance: **caching + measurement built** — ISR + `bom1` region pin + settings cache + client-side bag/wishlist (`D-164`), Speed Insights + Lighthouse CI (`D-164`/`D-165`), trigram search indexes (`D-171`), hero LCP delivered 57 KB (`D-164` session)
- Security/ops: **headers live** (`D-167`), **per-IP rate limits** (`D-168`), **daily backups + drill** (`D-169`, secret `C-27` pending), **Prisma 7, audit clean** (`D-166`), **DB-backed admin RBAC** (`D-176`), **preview DB isolation guard** (`D-177`, Neon integration install pending `C-28`); e2e guest journeys in CI (`D-170`); Sentry install, Neon PITR check, `Q-021` remainder pending (see `08-meetings/2026-11-30-technical-gap-analysis.md`)
- Open items: client deliveries for later phases (see `06-project/client-dependencies.md`)
