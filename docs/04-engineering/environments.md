# Environments & Configuration

**Status:** PROPOSED
**Last updated:** 2026-11-20

---

## Environments

| Env | Purpose | URL | DB | Payments |
|---|---|---|---|---|
| **Local** | Development | `http://localhost:3000` | Local Postgres or Neon dev branch | Razorpay test keys |
| **Preview** | Per-PR review | Vercel preview URL | Neon branch (ephemeral) | Razorpay test keys |
| **Production** | Live store | `https://onusri.<tld>` | Neon production | Razorpay live keys |

Every PR gets a preview deploy (Vercel) with an isolated DB branch — reviewers can test safely.

## Local server (Windows)

- Start: `pwsh -File scripts/dev-start.ps1` → http://localhost:3000. Idempotent: if a server is
  already running, it reports the URL instead of starting another.
- Stop: `pwsh -File scripts/dev-stop.ps1 -Port 3000`.
- Next.js allows only **one dev server per project directory**; stop it before switching ports.

## Environment variables (names only — no secrets here)

```txt
# Core
NODE_ENV
APP_URL
NEXT_PUBLIC_SITE_URL

# Database (Neon)
DATABASE_URL                    # pooled (-pooler) — app runtime
DATABASE_URL_UNPOOLED           # direct — written by `neon deploy`
DIRECT_URL                      # mirrors DATABASE_URL_UNPOOLED for Prisma migrations
NEON_BRANCH
NEON_BRANCH_ID
NEON_FUNCTION_HOST_SUFFIX

# Auth
AUTH_SECRET
AUTH_URL
OTP_PROVIDER                    # msg91 | twilio
OTP_API_KEY
OTP_SENDER_ID

# Payments
RAZORPAY_KEY_ID                 # test/live per env
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET

# Media
IMAGEKIT_PUBLIC_KEY
IMAGEKIT_PRIVATE_KEY
IMAGEKIT_URL_ENDPOINT

# Email
ZEPTOMAIL_API_URL
ZEPTOMAIL_SEND_TOKEN
MAIL_FROM
MAIL_ADMIN_TO

# Analytics / monitoring
NEXT_PUBLIC_GA_ID
SENTRY_DSN

# Shipping (when integrated)
SHIPPING_PROVIDER
SHIPPING_API_KEY
```

Rules:
- `.env.example` is committed with **names + comments only**.
- `.env.local` is git-ignored.
- `config/env.ts` validates presence/shape at boot (Zod).
- `NEXT_PUBLIC_*` is browser-exposed — never put secrets there.

## Current Neon project (provisioned 2026-11-22)

- Project `onusri-ecommerce`, Postgres **18**, region **aws-ap-southeast-1 (Singapore)**, branch `production` (`D-059`).
- `neon deploy` pulls `DATABASE_URL` (pooled), `DATABASE_URL_UNPOOLED`, `NEON_BRANCH`, `NEON_BRANCH_ID`, `NEON_FUNCTION_HOST_SUFFIX` into `.env.local`.
- Prisma uses pooled `DATABASE_URL` in preview/production; **local development uses `DATABASE_URL_UNPOOLED`** (falling back to `DIRECT_URL`) via `src/lib/db.ts`. Migrations always use `DIRECT_URL`; `prisma.config.ts` loads `.env.local`.
- If both Neon endpoints are intermittently unreachable, the storefront shell degrades gracefully (empty nav, zero bag count, code-default settings) and logs the failure; pages that need live DB data still fail. This is not a substitute for fixing connectivity/alerting.
- Initial migration applied; seed verified; `/api/health` returns `{ ok: true, db: "up" }`.
- `.neon` (local project/branch context) is git-ignored; `neon.ts` is committed as policy.

## Secrets management

- Source of truth: **Vercel project env vars** per environment.
- Local dev: `.env.local` (never shared in chat; use a password manager for handover).
- Rotation: on staff change, suspected leak, or quarterly for payment keys.

## Seeding & fixtures

- `prisma/seed.ts` creates sample categories, a handful of products with variants/images, a size guide,
  and an admin user — enough to build against before real catalogue exists.
- Never seed real customer/PII data into previews.

## Config files

| File | Purpose |
|---|---|
| `config/site.ts` | Brand name, contact, socials, currency default |
| `config/shipping.ts` | Pan-India zones, rates |
| `config/env.ts` | Zod-validated env access for the server |
| `prisma/schema.prisma` | Data model |
| `tailwind.config.ts` | Token → utility mapping |

## Promotion path

Local → Preview (PR) → `main` merge → Production. Migrations run in the deploy pipeline (see `deployment.md`);
never run destructive migrations against production without a backup and a logged decision.
