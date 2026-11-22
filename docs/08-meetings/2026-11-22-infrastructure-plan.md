# Meeting Notes — 2026-11-22 — Infrastructure Provisioning Plan

- **Date:** 2026-11-22
- **Type:** Project setup discussion
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-060`; `docs/06-project/infrastructure-status.md`

---

## Discussion

- **Neon is the only external account created so far** (`D-059`).
- **Local git** exists with commits, but **no GitHub remote**.
- **No Vercel** project yet.
- **No Docker or local Postgres** installed; this is **not a blocker** — Neon is the database.
- Client direction: when resources are needed, the developer should **set them up** and only **ask
  when authorization/ownership is required**.

## Decision

| ID | Decision |
|---|---|
| `D-060` | Provisioning policy: developer installs CLIs/scaffolds integrations and provisions where authorized; asks the client only for account ownership, browser auth, KYC, DNS, or secrets; secrets stay in `.env.local`/Vercel; Docker not required |

## Current status

See `docs/06-project/infrastructure-status.md`.

## Next provisioning order

1. GitHub remote (CI, previews, push) — when needed.
2. Vercel (preview/production deploys) — when needed.
3. ImageKit (media) — Phase 2.
4. Razorpay KYC — start early for Phase 3.
5. MSG91 + DLT / Zoho — Phase 3.
6. Sentry / domain — later.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Continue local Phase 1 (Auth.js, UI) without waiting on accounts | Developer |
| 2 | When CI/preview is needed: install `gh`, ask for auth + owner, create private repo | Developer/Client |
| 3 | When deploy is needed: install `vercel`, ask for sign-in, link project | Developer/Client |
| 4 | Start Razorpay KYC in parallel | Client |
