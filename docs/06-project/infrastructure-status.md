# Infrastructure & Accounts Status

**Status:** LIVING
**Last updated:** 2026-11-25

Live status of every external resource.

**Policy (`D-060`):** the developer installs CLIs, scaffolds integrations, and provisions where
authorized. The client owns production accounts (`D-015`). The developer asks only for account
ownership, browser auth, KYC, DNS, or secrets.

## Current status

| Resource | Status | Owner | Needed by | Notes |
|---|---|---|---|---|
| Neon Postgres | ✅ Provisioned | Client | Done | PG 18, Singapore, branch `production` (`D-059`) |
| Local git repo | ✅ Pushed | Developer | Done | `master` at `onusri/in`, tracking `origin/master` |
| GitHub remote | ✅ Live | Client/Developer | Done | `https://github.com/onusri/in.git`, branch `master`; access granted 2026-11-29; **backup secret `NEON_DIRECT_URL` pending (`C-27`)** |
| Vercel | ✅ Preview live | Client | Done (preview) | `https://in-delta-snowy.vercel.app/` from `onusri/in@master`; env vars Preview scope; production + custom domain pending; `vercel.json` pins functions to `bom1` (`D-164`, applies on next deploy) |
| ImageKit | ❌ Not created | Client | Phase 2 (media) | Free tier |
| Razorpay | ❌ Not created | Client | Phase 3 (KYC) | Start KYC early |
| Zoho Mail + ZeptoMail | ❌ Not created | Client | Phase 3 (email) | DNS/SPF/DKIM/DMARC |
| MSG91 + DLT | ❌ Not created | Client | Phase 3 (OTP) | DLT takes time; auth OTP is dev-only until connected |
| Sentry | ❌ Not created | Client | Phase 4/6 | Free Developer plan; errors + DB events + 1 uptime monitor; email via shared ops alias |
| Domain | ✅ Purchased — **onusri.in** at WordPress.com (client account, `D-162b`) | Client | M6 | Vercel cannot sell `.in`; connect to Vercel next |
| Docker / local Postgres | Not needed | — | — | Neon replaces local DB |

## Who does what

- **I do myself (once authorized):** install CLIs (`gh`, `vercel` via winget), create/link projects,
  create Neon branches, configure env vars, deploy previews, run migrations, set up CI.
- **Needs you:** create/own accounts, browser sign-in, KYC, DNS, keys/secrets, domain purchase,
  access grants.

## When I'll ask you

1. **GitHub remote** — when we want CI, previews, backup, or push. I'll install `gh`, then ask you to
   authorize and choose the owner (client vs developer).
2. **Vercel** — when we're ready for a preview deploy. I'll install/link the CLI and ask you to sign in.
3. **ImageKit** — before catalogue images (Phase 2).
4. **Razorpay** — start KYC now; needed by Phase 3 (takes days).
5. **MSG91 + DLT / Zoho** — before OTP/email (Phase 3).
6. **Domain** — `onusri.in` purchased at WordPress.com (client account); grant DNS access, then connect to Vercel (`D-162b`).

## Rules

- No secrets in chat or the repo; `.env.local` and Vercel env only.
- Client owns production accounts (`D-015`).
- I proceed locally without blocking on accounts that aren't needed yet.
