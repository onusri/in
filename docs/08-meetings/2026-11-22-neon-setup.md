# Meeting Notes — 2026-11-22 — Neon Postgres Setup

- **Date:** 2026-11-22
- **Type:** Infrastructure provisioning / verification
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-059`; `docs/04-engineering/environments.md`

---

## What was done

- Installed/linked the Neon CLI context for project `winter-credit-53366442`.
- `neon init` installed Neon skills/MCP at user level and wrote `neon.ts`.
- Signed in via `neon login` (browser), then `neon deploy`.
- Pulled Neon env vars into `.env.local`; mapped `DIRECT_URL` from `DATABASE_URL_UNPOOLED` for Prisma.
- Applied initial migration and seeded the database.
- Added `/api/health` to prove DB connectivity through the app.

## Verified outputs

- `neon status`: project **onusri-ecommerce**, region **aws-ap-southeast-1**, **Postgres 18**, branch **production**.
- `neon deploy`: no branch changes; pulled `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `NEON_BRANCH`, `NEON_BRANCH_ID`, `NEON_FUNCTION_HOST_SUFFIX`.
- Migration: `20261122035531_init` applied; schema in sync.
- Seed: `Seed complete.`
- DB counts: categories **2**, products **2**, variants **4**, admin users **1**, settings **1**.
- `GET /api/health` → `{"ok":true,"service":"onusri-api","db":"up"}`.
- Home page → HTTP **200**.
- `npm run build` → success.

## Driver decision (per Neon skill)

- **Preserve Prisma**; do not switch ORM/drivers for this change.
- **Pooled** `DATABASE_URL` for the app runtime; **direct** `DIRECT_URL` for migrations (`directUrl` + `prisma.config.ts`).
- Node runtime on Vercel: Prisma's pooled connection is appropriate; no serverless driver needed now.

## Security notes

- `.env.local` holds the secrets; it is **git-ignored** and never printed.
- `.neon` (local project/branch context) is **git-ignored**; `neon.ts` is committed.
- `neon init` added a remote Neon MCP server to the **user-level** opencode config
  (`https://mcp.neon.tech/mcp`) and installed Neon skills under `~/.agents/skills`.
  A restart is needed for opencode to load them. The MCP server is a remote trust surface; remove it
  if not used.

## Follow-ups

| # | Action | Owner |
|---|---|---|
| 1 | Add env vars to Vercel for preview/production | Developer/Client |
| 2 | Create a Neon `preview` branch for PR previews | Developer |
| 3 | Add `pg_trgm` extension when search is implemented | Developer |
| 4 | Replace `owner@onusri.test` seed admin with a real owner login (OTP) | Developer |
