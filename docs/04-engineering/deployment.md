# Deployment & Operations

**Status:** PROPOSED
**Last updated:** 2026-11-24

Hosting: **Vercel** (Next.js) + **Neon** (Postgres) + **ImageKit** (media). Automated via Git;
migrations handled in the pipeline; monitoring and rollback defined below. Functions are pinned to
**`bom1` (Mumbai)** via `vercel.json` (`D-164`) — closest region to the audience and the Singapore DB.

> **Portability (`D-033`/`D-034`):** Vercel + Neon is the recommended default, **not a requirement**.
> The app is standard Next.js + PostgreSQL and can move to any Node.js host + managed Postgres
> (Render, Railway, Fly.io, AWS/GCP/Azure, or a VPS). No proprietary services are used for core function.

### Moving to a VPS later (portability)

**Unchanged:** application logic, UI, database schema, APIs, integrations (behind adapters).
**Changed — infra/config, not business code:**
- Deploy: Dockerfile + Node server behind Caddy/Nginx + TLS (or Coolify/Dokploy/CapRover).
- Secrets: move env vars to the VPS secret store.
- Database: Neon → managed/self-hosted Postgres (connection string change).
- Images: keep **ImageKit** (no change) or self-host with `next/image` + `sharp`.
- Cron: Vercel Cron → system cron/scheduler.
- Cache: persistent ISR cache; Redis only if running multiple app instances.
- CI: build a Docker image in GitHub Actions and deploy it to the VPS.

To keep this true: standard Next.js APIs, env-driven config, and media adapters — no Vercel-only functions.

---

## Environments & pipeline

```
feature branch ──PR──▶ Vercel Preview (Neon branch, test keys)
                         │  CI: lint · typecheck · unit · build
                         ▼ (merge to main)
                    Vercel Production (Neon prod, live keys)
                         │  post-deploy smoke tests
                         ▼
                    Monitoring (Sentry, Vercel Analytics)
```

## Database migrations

- Develop with `prisma migrate dev` locally (Prisma 7: run `prisma generate` explicitly afterwards).
- In CI/production: `prisma migrate deploy` as a **pre-build/release step** (run once, not per request).
  **Implemented:** CI runs it against the disposable Postgres (`D-165`); Vercel `buildCommand` runs
  `node scripts/assert-preview-db.mjs && prisma generate && prisma migrate deploy && next build`
  (`vercel.json`, retried once for Neon cold starts). Note: when Neon compute is suspended, CLI
  connections can hit P1001 on the first attempt; the build retry covers it. Direct migrations use
  `DATABASE_URL_UNPOOLED` first, then the local/CI `DIRECT_URL` fallback (`D-177`).
- **Additive-first** migrations (expand → migrate → contract) to avoid downtime; destructive changes need a backup + logged decision.
- Never edit applied migrations; add a new one.
- **Vercel database envs (`D-177`):** the **Neon-Managed Vercel integration** injects `DATABASE_URL`
  (pooled runtime) and `DATABASE_URL_UNPOOLED` (direct, migrations) for Production and each preview
  branch. Do **not** add manual `DATABASE_URL`/`DIRECT_URL` in Vercel — remove them from both scopes
  so the integration can manage them. `AUTH_SECRET` and `NEXT_PUBLIC_SITE_URL` stay manual; set a
  **Preview-only `AUTH_SECRET`** so preview sessions cannot be replayed in production.
- **Preview database isolation (`D-177`):** branch-per-preview via the Neon-Managed integration.
  Preview branches are named `preview/<git-branch>`, parented from the Neon default (`production`),
  and deleted when the git branch is deleted (enable auto-delete). `scripts/assert-preview-db.mjs`
  runs before `prisma generate` and fails the build if the injected `DATABASE_URL`/
  `DATABASE_URL_UNPOOLED` are missing; `lib/db.ts` also fails closed at preview runtime. A
  misconfigured preview therefore cannot migrate, read, or write production. Until the integration
  is installed, **preview builds fail safely**; production keeps the `DIRECT_URL` fallback.
- **Manual install (`C-28`, bridge/client):** Neon Console → Integrations → Vercel (or Vercel
  Marketplace → Connectable Accounts → Neon) → link Vercel project `in` to Neon project
  `winter-credit-53366442`, production branch `production`, enable **Automatically delete obsolete
  Neon branches**, remove conflicting DB env vars, then redeploy production once. Preview branches
  clone production data (PII): enable Vercel deployment protection and never use live provider keys
  in preview.
- **CI ordering:** seed the Postgres service **before** `next build`, or the ISR prerender captures
  an empty catalogue and the e2e guest journey fails against fresh cache.

## Build & release checklist

- [ ] Env vars present for target env
- [ ] Migrations applied
- [ ] `npm run build` clean
- [ ] Smoke tests green on preview
- [ ] Real Razorpay keys only in production; webhook URL set to production
- [ ] Cache/revalidation working (no stale prices after publish)

## Domains & DNS

- Domain **`onusri.in`** (`D-162b`): purchased by the **client at WordPress.com** (client-owned); Vercel cannot sell `.in`.
- Apex canonical + `www` configured with 301 redirect to canonical host; DNS at WordPress.com or Vercel nameservers (developer delegated access). Copy existing MX/TXT before any nameserver switch.
- TLS via Vercel (auto), HSTS enabled.
- After registration: set `NEXT_PUBLIC_SITE_URL=https://onusri.in`; add SPF/DKIM/DMARC before mailbox/ZeptoMail (`C-06`).
- Existing domain/DNS access required from client (`Q-007`, `Q-008`).

## Monitoring & alerts

| Signal | Tool | Alert |
|---|---|---|
| Errors | Sentry | New error / spike → email/Slack |
| Webhook failures | custom logs + Sentry | Any failed Razorpay webhook |
| 5xx rate | Vercel | Threshold breach |
| Core Web Vitals | Vercel Analytics | Regression vs budget |
| DB health | Neon + `/api/health` | Connection alarms; **503 from external uptime monitor** |
| DB degradation | app logs (`db_unavailable`/`db_recovered`) + Sentry | Email on event (free tier) |
| Uptime / 503 | Sentry uptime monitor (free) | **Email** after 3 failed 1-min checks on `/api/health` |
| App errors | Sentry (free) | Email on new issue/spike |
| Order anomalies | scheduled reconciliation job | Payment captured without order, etc. |

## Backups & restore

- Neon automated PITR (verify the retained window on the client's plan in the Neon console).
- **Implemented (`D-169`):** daily logical dump (`pg_dump --format=custom`, verified with
  `pg_restore --list`) via GitHub Actions into 30-day artifacts; requires the `NEON_DIRECT_URL`
  repo secret (`C-27`). Object storage replaces artifacts when media infra exists.
- **Restore drill executed 2026-11-30:** dump restored into a disposable `postgres:18` container;
  row counts matched production; teardown clean.
- **Quarterly restore drill** into a scratch target; verify data + app boot.

## Rollback

- **Code:** Vercel "Instant Rollback" to previous deployment.
- **DB:** restore from PITR/branch; destructive migrations are forward-fixed, never rolled back blindly.
- Document any rollback in the decision log with cause.

## On-call / ownership

- Solo developer with client as business owner.
- Response targets (retainer): P1 (store down/checkout broken) same day; P2 within 2 business days; P3 scheduled.
- Contact + escalation documented in `06-project/communication-plan.md`.

## Cost watch

Vercel Pro, Neon usage, ImageKit, ZeptoMail, SMS/OTP — review monthly; alert on unusual spikes (e.g. egress, SMS abuse).

## Go-live checklist (Phase 6)

- [ ] All blocking questions answered
- [ ] Real catalogue + images loaded & proofread
- [ ] GST/shipping/payments configured and tested (checkout stays paused until Razorpay)
- [ ] Razorpay live keys + webhook verified end-to-end with a real ₹1 order
- [ ] Legal pages published
- [ ] SEO: metadata, sitemap, robots, structured data, redirects
- [ ] Analytics/consent live; purchase event fires
- [ ] Backups + monitoring confirmed
- [ ] Client trained; credentials handed over securely
- [ ] Hypercare window agreed
