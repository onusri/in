# Meeting Notes — 2026-11-30 — Technical Gap Analysis (Current State vs Plan)

- **Date:** 2026-11-30
- **Type:** Architecture/ops review (analysis only — no code this session)
- **Attendees:** Bridge person, Delivery team (agent)
- **Trigger:** Bridge asked whether any technical part was missed in the current state/plan,
  specifically **caching for faster loading**.
- **Related:** `architecture.md`, `05-operations/performance.md`, `D-133`, `D-157`/`D-158`,
  `D-160`, `NFR-PERF-01/02`, `D-164`, `NFR-PERF-03`.

---

## 1. Current state (verified against code + decision log)

Built and working: catalogue (shop/category/collection/search/wishlist with shared client-side
filters), PDP buy experience, bag + optimistic mini-cart drawer, OTP-first auth (dev scaffold) +
optional password, account portal, admin (orders, products/inventory, collections, categories,
size guides, settings hub, newsletter), support phases 1–2 + support centre, SEO foundations,
image/loading-shell standard (`D-133`), DB circuit-breaker resilience (`D-157`/`D-158`), toast
system. Decisions run through `D-163` (plus the duplicated `D-162` registrar row).

Not built / pending (already tracked): Razorpay (checkout paused, `D-109`), coupons, blog/content
admin, design-request inbox, admin support inbox + help centre + attachments/email/SLA, real
MSG91/ZeptoMail delivery, ImageKit account, Sentry install (`D-160`, `C-26`), analytics/GSC,
production deploy + DNS connect (domain purchased, `D-162b`), real SKU/photography/GST.

## 2. Finding A — caching was planned but never built (the bridge's suspicion is correct)

`architecture.md` (2026-11-20) promised: Home static+ISR, PLP ISR per category with tag
revalidation, PDP `generateStaticParams` + tag revalidation, settings "cached and revalidated on
save". `performance.md` lists "Cache/revalidate catalog pages" as a technique. **None of it exists
in code:**

1. **Every storefront page is fully dynamic SSR.** The storefront layout reads the bag count via
   `cookies()` (`src/app/(storefront)/layout.tsx:21` → `src/features/cart/queries.ts:38`), which
   opts every route out of static/ISR. The PDP additionally reads `auth()` + wishlist state
   (`src/app/(storefront)/product/[slug]/page.tsx:45-46`).
2. **No caching primitives anywhere:** no `revalidate` on home/shop/category/PDP/search (only
   `/collections` index+detail at 60s and sitemap at 1h), no `generateStaticParams`, no
   `revalidateTag`/`cacheTag`/`"use cache"`/`unstable_cache`. Admin mutations call
   `revalidatePath("/", "layout")` but there is almost no cached output to invalidate.
3. **Settings hit the DB per key per request** (`src/lib/settings.ts:9-19`). Home + layout alone
   run ~4 setting queries + categories-with-counts + collections + bag count + page queries ≈
   **7–10 Neon queries per page view**, uncached.
4. **No `vercel.json` → no function region pinning.** Vercel defaults to US East (iad1) while Neon
   is in Singapore (`D-059`): ~200ms+ round trip per query batch, and the PDP runs sequential
   queries. Indian users pay edge→US→Singapore→US→edge. The <800ms TTFB budget is at risk.
5. **Neon scale-to-zero cold starts** (free/low tiers suspend idle compute) add seconds to the
   first request after quiet periods; with no cache, every visitor can hit a cold DB.
6. Nothing measures this: no Lighthouse CI, no Vercel Analytics/Speed Insights installed
   (see Finding B1).

### Proposed fix — `D-164` (CONFIRMED — bridge approved as proposed, 2026-11-30)

Incremental ISR first (no new packages, fits Next 16.4):

1. **Pin Vercel functions to `bom1` (Mumbai)** via `vercel.json` — closest region to the audience
   and ~60ms from Singapore DB instead of ~200ms+ from US East.
2. **Un-personalise the public shell:** move bag count and wishlist state to client-side fetches
   (the drawer already lazy-fetches via `fetchCart`; header count can load on mount through the
   existing provider). Layout no longer reads cookies → pages become cacheable.
3. **ISR for public catalogue:** `revalidate = 60` on home, `/shop`, `/shop/[category]`,
   collections (already), and static content pages; PDP gets `generateStaticParams` for published
   slugs + `revalidate = 60`. Displayed price/stock may lag ≤60s, which is safe because
   add-to-bag/checkout recompute server-authoritatively. Admin saves already revalidate paths;
   keep that, add targeted tags later if needed.
4. **Settings cache:** per-request dedupe (React `cache()`) + short-TTL shared cache (~60s),
   invalidated on settings save.
5. **Never cache** cart/checkout/account/admin/support ticket pages (per-user data).
6. **Time-gated content** (announcement expiry, collection windows) stays correct because the
   revalidate window (60s) is finer than the business granularity; keep the existing client-side
   expiry checks where present.
7. **Measure:** add Lighthouse CI (warn→enforce per `performance.md`) + Vercel Speed Insights so
   `NFR-PERF-01/02` and the Phase 2 exit criterion (Lighthouse ≥90) are actually verified.

Alternative considered: Next 16 `cacheComponents` + `"use cache"`/`cacheLife`/`cacheTag` — cleaner
long-term model but a larger refactor of every data function and the dynamic shell; defer until
ISR is in place and measured. Redis/external cache stays deferred per `D-008`/`architecture.md`.

## 3. Finding B — other technical gaps (plan vs built)

| # | Gap | Evidence | Treatment |
|---|---|---|---|
| B1 | **No performance measurement** — Lighthouse CI promised in `performance.md`/`testing.md`; no `@vercel/analytics`/`speed-insights` in `package.json`; Phase 2 exit "Lighthouse ≥90" unverified | `.github/workflows/ci.yml` (lint/typecheck/test/build only) | Fold into `D-164` work |
| B2 | **Security headers not implemented** — `security.md` §Transport requires HSTS, CSP (report-only→enforce), nosniff, Referrer-Policy, frame-ancestors, Permissions-Policy; `next.config.ts` has no `headers()` | `next.config.ts`, `security.md:134-139` | Security-first (`D-013`/`D-014`): implement before launch, feature session |
| B3 | **Migrations not in the deploy pipeline** — `deployment.md` requires `prisma migrate deploy` as a release step; CI only builds; no Vercel build command override → prod schema drift risk on first production deploy | `ci.yml`, `deployment.md:41-46` | Add release step before production go-live |
| B4 | **Backups unimplemented** — `NFR-DATA-01` + `deployment.md` promise weekly logical dumps, 30-day retention, quarterly restore drill; no script/cron exists; Neon plan's PITR window must be verified (free tiers are short) | `scripts/` (dev helpers only) | Implement backup job + one restore drill before launch |
| B5 | **Monitoring decided, not installed** — Sentry-only free (`D-160`); no `@sentry/nextjs`; blocked on client account + ops alias (`C-26`) | `package.json`, `monitoring.md:81-83` | Already tracked; launch gate |
| B6 | **Rate-limit holes** — per-IP OTP limits and support-intake IP limits open (`Q-021`, `D-154`); newsletter has an IP-hash limit | `open-questions.md` Q-021 | Close before real OTP/support intake goes live (no security debt) |
| B7 | **No integration/e2e tests** — `testing.md` plans Playwright journeys + DB integration tests; only 28 unit-test files exist; roadmap exit criteria depend on them | `tests/unit/` only | Add before Phase 3/4 exit sign-off |
| B8 | **Search at scale** — ILIKE across 6 fields, no trigram/GIN index (`D-034` mentioned trigram); results capped at 48, pagination open (`UI-35`) | `queries.ts:342-365`, schema indexes | Fine for 30–60 SKUs; revisit post-launch, not a blocker |
| B9 | **Hero LCP source is 214KB** vs 200KB budget (delivered bytes via `next/image` AVIF are likely under; verify with Lighthouse once B1 lands) | `public/images/lookbook/hero-assamese-bridal-v2.webp` | Verify, re-compress if needed |
| B10 | **Doc hygiene** — `D-162` used twice (2026-11-26 support polish; 2026-11-29 registrar change); erratum added, cite `D-162a`/`D-162b`. Skill snapshot still says "D-001…D-110" (stale) | `decision-log.md` | Erratum appended this session; living-doc citations updated to `D-162b` |

Known client-side blockers (unchanged, already tracked in `client-dependencies.md`): Razorpay KYC,
MSG91 + DLT (start early — DLT takes time), ZeptoMail + SPF/DKIM/DMARC, ImageKit account, DNS
connect for `onusri.in`, Sentry account/alias, GST/HSN table, real SKUs/photography, genuine
testimonials replacing demo content (`C-36`), grievance-officer details (`Q-018`).

## 4. Decisions

- **`D-164` CONFIRMED** — storefront caching + fast-loading plan (section 2); bridge approved as
  proposed in this session. Build happens in a feature session on request (no code this session).
- **Erratum** — `D-162` duplication recorded (append-only; no history edited).
- No scope/stack change: ISR + region pinning implement the already-documented architecture.

## 5. Action items

| # | Action | Owner | Due |
|---|---|---|---|
| A1 | ~~Approve or amend `D-164` (caching plan)~~ **Done 2026-11-30 — approved as proposed** | Bridge | Done |
| A2 | Implement `D-164`: region pin, shell un-personalisation, ISR, settings cache | Developer | Feature session after A1 |
| A3 | Lighthouse CI + Speed Insights; verify budgets incl. hero LCP bytes | Developer | With A2 |
| A4 | Security headers (HSTS/CSP report-only/nosniff/referrer/frame/permissions) | Developer | Feature session, before launch |
| A5 | `prisma migrate deploy` release step (CI/Vercel build) | Developer | Before first production deploy |
| A6 | Backup job (weekly logical dump, 30-day retention) + restore drill; verify Neon PITR window | Developer | Before launch |
| A7 | Per-IP rate limits for OTP + support intake (`Q-021`) | Developer | Before real OTP/intake goes live |
| A8 | Playwright e2e + integration tests for critical journeys | Developer | Before Phase 3/4 exit |
| A9 | Client accounts: Razorpay KYC, MSG91/DLT, ZeptoMail, ImageKit, Sentry, DNS connect | Client | Per `client-dependencies.md` |

## 6. Open questions

- `Q-024` (new): Prisma 6 CLI dev-dependency advisories (deepmerge-ts stack exhaustion,
  effect ReDoS) — dev/build-time only, not in the production runtime bundle; the fix is a
  breaking Prisma 7 upgrade, raised as a decision rather than smuggled into this feature.
- Existing `Q-018`–`Q-022` remain as tracked.

## 7. Implementation — same session, bridge said "go" (D-164 built)

No blockers found; the bridge authorised the build. Delivered:

1. **Region pin:** `vercel.json` → `regions: ["bom1"]` (Mumbai; closest to the audience and
   ~60ms from the Singapore DB instead of ~200ms+ from the US-East default).
2. **Un-personalised shell:** layout no longer reads the bag cookie; `CartDrawerProvider`
   fetches the bag once on mount (primes the drawer cache too). New `CustomerProvider`
   (`features/accounts/components/customer-provider.tsx`) fetches session presence +
   wishlist ids via `fetchWishlistState`; TopBar sign-in links, header wishlist badge,
   grid hearts, quick-view and PDP wishlist all read it. A boolean sessionStorage hint
   avoids the utility-bar flash for returning signed-in visitors (no PII).
3. **ISR:** `revalidate = 60` on home, `/shop`, `/shop/[category]`, collections, PDP and
   content pages; `generateStaticParams` for published PDP slugs, stocked categories and
   visible collections (DB-failure-safe: returns `[]` so CI/builds without a DB still pass).
   Filter URL state moved from server `searchParams` to a client mount read in `ShopCatalog`
   (deep-link filters apply on mount; back/forward unchanged). Search/cart/checkout/account/
   admin/support stay dynamic. Wishlist toggles no longer revalidate public paths.
4. **Settings cache:** `getSetting` deduped per request (React `cache()`) + 60s per-instance
   TTL store, cleared on settings save/revert (`invalidateSettingsCache`).
5. **Resilience alignment:** `PrismaClientInitializationError` is now always classified
   transient (connection-layer failures, incl. missing env at build time) so the public shell
   degrades to code defaults instead of crashing prerenders; test added.
6. **Measurement:** `@vercel/speed-insights` in the root layout (real-user CWV on Vercel);
   `lighthouserc.json` + `.github/workflows/lighthouse.yml` (manual dispatch + weekly,
   warn-first budgets from `performance.md`, results as artifacts).
7. **CI database (`D-165`):** CI now builds against a disposable `postgres:18` service with
   `prisma migrate deploy` — ISR prerenders need a real schema; no Neon secrets in CI.
   This also lands the migrate-deploy pipeline step from `deployment.md` (A5 partial).

**Verification:** lint ✅ typecheck ✅ tests 123/123 ✅ build ✅ (public routes ○/● with 1m
revalidate; personal routes ƒ). Prod smoke on `next start`: home/shop/PDP/category →
`x-nextjs-cache: HIT`, cart dynamic, `/api/health` `db: up`. Unreachable-DB build simulation
confirmed page queries need a real schema → solved by the CI service container (verified on
next push). New files prettier-clean; repo-wide formatting drift (81 files) left untouched.

**Known trade-offs (accepted in D-164):** badges/sign-in links appear after a short client
fetch on full page loads; filtered deep-links flash default filters for one frame; cached
pages freeze the degraded banner state (cached pages keep serving during outages — intended).

**Security note:** `npm audit` reports 4 high advisories in the Prisma 6 CLI dev chain
(`deepmerge-ts`, `effect`) — pre-existing, dev/build-time only. Raised as `Q-024`
(Prisma 7 upgrade decision); not deferred silently.

**Remaining actions:** A4 security headers, A6 backups + restore drill, A7 per-IP rate
limits, A8 e2e tests, A9 client accounts — unchanged. Deploy note: `vercel.json` region pin
takes effect on the next Vercel deployment (not pushed this session).

## 8. Gap closure — same day, bridge directive "fix the audit findings + all gaps"

Bridge instructed: fix the 4 audit findings and every remaining gap under the cache/gap-analysis
umbrella, installing Docker locally if needed. Delivered and verified:

1. **Prisma ORM 7 (`D-166`, closes `Q-024`):** `prisma`/`@prisma/client` 7.10.1, `prisma-client`
   generator into `src/generated/prisma` (gitignored, `postinstall` regenerate), `@prisma/adapter-pg`
   driver adapter, datasource config moved to `prisma.config.ts`, `effect@^3.22.5` override for
   Prisma's own vulnerable pin, vitest config (alias + unit-only include). **`npm audit` = 0.**
   Verified: `migrate status` vs Neon, build prerender, runtime smoke, 123 unit tests.
2. **Security headers (`D-167`):** HSTS/nosniff/referrer/frame/Permissions-Policy + CSP report-only
   in production builds; CSP omitted in dev. Nonce-based CSP deferred (breaks ISR) — documented.
3. **Per-IP rate limits (`D-168`, `Q-021` partial):** `RateLimitBucket` + fixed-window limiter
   (HMAC IP only): OTP send 10/15m, password sign-in 20/15m, support intake 5/10m. Migration
   applied.
4. **Backups (`D-169`, `NFR-DATA-01`):** daily `pg_dump` workflow (postgres:18 container,
   verify + 30-day artifact retention). **Restore drill executed:** dump → disposable
   `postgres:18` (Docker Engine inside the existing WSL2 Ubuntu) → restore exit 0 → row counts
   matched → teardown. Blocked on repo secret `NEON_DIRECT_URL` (`C-27`, admin action).
5. **E2E (`D-170`, A8):** Playwright — guest journeys (browse/PDP/bag/paused checkout/search/URL
   filters) pass on Chromium + Pixel 5 and run in CI after seeding; auth journeys (register dev
   OTP, admin OTP) pass against the dev server (`test:e2e:auth`); CI auth e2e waits on real OTP.
6. **Release step (A5):** `vercel.json` `buildCommand` = `prisma generate && migrate deploy`
   (retried once for Neon cold starts) `&& next build`.
7. **Search trigram (`D-171`, B8):** `pg_trgm` + Prisma-declared GIN indexes on title/short
   description; applied and verified.
8. **Hero LCP (B9):** delivered bytes measured **57 KB @1920w AVIF / 23 KB @1080w** — within the
   200 KB budget; no recompression needed.

**Verification:** `npm audit` 0 · lint ✅ · typecheck ✅ · unit 123/123 ✅ · build ✅ ·
guest e2e 6/6 ✅ · auth e2e 2/2 ✅ · restore drill ✅. Docs updated (decisions `D-166`–`D-171`,
`security.md`, `deployment.md`, `testing.md`, `performance.md`, `data-model.md`, requirements,
open questions, dependencies).

**Still open (client-side / tracked):** A9 client accounts (Razorpay KYC, MSG91+DLT, ZeptoMail
DNS, ImageKit, Sentry `C-26`, GitHub backup secret `C-27`, DNS connect), `Q-021` remainder (real
OTP delivery, JWT revocation on password reset, verified-identifier change policy), Neon PITR window
console check, coupons/checkout rate limits with their features, Sentry install. No commit/push
was performed (not instructed).

## 9. Post-push incident — first CI/Vercel run (same day)

Bridge reported two failures on the first pipeline run after `c450ee3`:

1. **Vercel build failed** — `P1001 Can't reach database server at localhost:5432` in the new
   `buildCommand`. Cause: `DIRECT_URL` was absent from the Vercel project env, so the
   `prisma.config.ts` placeholder resolved to localhost. Fixed: `DIRECT_URL` added as a
   Preview+Production secret via the Vercel CLI (value piped from `.env.local`, never printed);
   `DATABASE_URL`/`AUTH_SECRET` also extended to the Preview scope. Docs note added to
   `deployment.md`. Also discovered the project had been renamed (`in`, prod
   `https://in-onusriit-4873.vercel.app`) — stale URLs fixed in `README`, `lighthouserc.json`,
   `lighthouse.yml`, `infrastructure-status.md`.
2. **CI e2e guest journey failed** (`a[href^="/product/"]` not found) — CI order was
   `build → seed`, so the ISR prerender captured an **empty catalogue** and the 60s window was
   still fresh during the tests (dynamic pages like `/search` passed — consistent). Fixed: CI now
   seeds **before** `next build`.

**Lesson (recorded in `deployment.md`):** ISR makes build-time data presence part of the test
fixture — seed before build in every pipeline that prerenders. `vercel link` rewrites/merges
`.env.local`; verified local keys survived. Redeploy happens automatically on the next push.

## 10. Second-pass sweep — gaps neither built nor planned (bridge asked "any more?")

Verified against code + docs; these are in **neither** the build **nor** the plan:

**Launch-impacting**
1. **Staff account management UI** — `AdminUser` + RBAC exist, but no admin screen to
   create/deactivate staff; owner can't onboard support staff (`C-24`) without developer help. → `Q-025`.
2. **Order/invoice number generation** — schema has unique `Order.orderNumber` /
   `Invoice.invoiceNumber` columns but **no code writes them** (order creation left with COD removal;
   Razorpay checkout must add it). GST invoices legally need sequential numbering + series — format
   and fiscal-year policy undecided. → `Q-026`.
3. **Preview isolation gap** — every preview deploy runs `prisma migrate deploy` **against the
   production Neon branch** (`NEON_BRANCH=production`; the ephemeral-branch preview from
   `deployment.md` was never built). Additive-first is the only guard. → `Q-028`.
4. **Slug-rename URL breaks** — renaming a category/collection/product slug in admin silently
   404s live URLs (accepted in `D-107`); `next.config` redirects are hardcoded one-offs. With
   ISR + sitemap this becomes a real SEO risk at 30–60 SKUs. → `Q-029`.

**Compliance (DPDP / India)**
5. **No data-rights mechanism** — account deletion request flow, `deletedAt` purge job, ticket/
   subscriber retention — nothing planned. → `Q-027` (with `Q-018`).

**Scale/reliability**
6. **Neon launch tier + pool strategy undefined** — each serverless instance holds a pg pool
   (default max 10) against the pooler; NFR-SCALE-01 (10× festive spike) could exhaust connections;
   cold compute still hits write paths (cart, auth). No plan/ADR. → `Q-030`, `R-020`.
7. **No load testing** — nothing in the plan makes NFR-SCALE-01 testable. → part of `Q-030`.

**Ops quality-of-life (small, worth scheduling)**
8. Order export CSV for fulfilment/Shiprocket workflow. 9. Low-stock alerts to owner (thresholds
   exist; no notification). 10. Node version drift: Vercel builds on Node 26.x, CI/local on 24,
   no `engines` in package.json — pin. 11. Admin 2FA — never discussed; accept risk or decide.

Not gaps (checked): cookie consent (only essential cookies; analytics consent already planned),
CSRF (Auth.js), money rounding (paise ints), IST expiry, backups (done), rate limits (done),
e2e auth (waits on real OTP, planned), integration tests + axe (planned, unbuilt — tracked).

Actions: `Q-025`–`Q-030` + `R-020`/`R-021` registered; numbering folds into the Razorpay checkout
milestone; staff UI recommended next after support inbox.
