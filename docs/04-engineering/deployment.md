# Deployment & Operations

**Status:** PROPOSED
**Last updated:** 2026-11-24

Hosting: **Vercel** (Next.js) + **Neon** (Postgres) + **ImageKit** (media). Automated via Git;
migrations handled in the pipeline; monitoring and rollback defined below.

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

- Develop with `prisma migrate dev` locally.
- In CI/production: `prisma migrate deploy` as a **pre-build/release step** (run once, not per request).
- **Additive-first** migrations (expand → migrate → contract) to avoid downtime; destructive changes need a backup + logged decision.
- Never edit applied migrations; add a new one.

## Build & release checklist

- [ ] Env vars present for target env
- [ ] Migrations applied
- [ ] `npm run build` clean
- [ ] Smoke tests green on preview
- [ ] Real Razorpay keys only in production; webhook URL set to production
- [ ] Cache/revalidation working (no stale prices after publish)

## Domains & DNS

- Domain **`onusri.in`** (`D-162`): purchased by the **client at WordPress.com** (client-owned); Vercel cannot sell `.in`.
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

- Neon automated PITR (daily + continuous).
- Weekly logical dump to object storage; 30-day retention.
- **Quarterly restore drill** into a scratch branch; verify data + app boot.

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
