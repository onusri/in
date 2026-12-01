# Meeting Notes - 2026-11-30 - Preview DB Isolation (Gap Queue #2)

- **Date:** 2026-11-30
- **Type:** Ops/architecture change - gap remediation queue #2 (`Q-028`, `R-021`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-177`; `C-28`; `C-29`; `Q-030`; `D-165`; `D-169`

---

## Problem

Every Vercel preview deployment ran `prisma migrate deploy` against the production Neon branch, and
previews read/wrote production data. A bad preview migration could hit live data (`R-021`).

## Options considered

1. **Neon-Managed Vercel integration, branch-per-preview (chosen).** Each preview gets
   `preview/<git-branch>` from the Neon default branch, injected `DATABASE_URL` /
   `DATABASE_URL_UNPOOLED`, and auto-delete when the Git branch is removed. True schema + data
   isolation per PR, minimal custom CI.
2. **Single shared `preview` Neon branch (fallback).** One branch for all previews; easy, but
   previews share data and can collide on migrations. Documented, not chosen.
3. **Production-only migrate gate.** Stops preview schema writes but leaves previews reading/writing
   production data. Rejected as insufficient.

## Shipped code

- `prisma.config.ts` now prefers `DATABASE_URL_UNPOOLED` (injected per environment/branch) over the
  local/CI `DIRECT_URL` fallback.
- `scripts/assert-preview-db.mjs` runs first in `vercel.json` `buildCommand`; if
  `VERCEL_ENV=preview` and the integration has not injected `DATABASE_URL` +
  `DATABASE_URL_UNPOOLED`, the build fails before `prisma generate`/`migrate deploy`.
- `lib/db.ts` fails closed at preview runtime if those vars are missing, so a misconfigured preview
  cannot silently fall back to a manual production URL.
- Production keeps the `DIRECT_URL` fallback, so production deploys still work until the integration
  is installed.
- `.env.example` and deployment/security docs updated.
- No schema change or migration.

## Manual setup (bridge/client) - `C-28`

1. In **Neon Console → Integrations → Vercel**, choose **Add / Install from Vercel Marketplace**
   (or Vercel Marketplace → **Connectable Accounts → Neon**). Select **Link Existing Neon Account**.
2. Choose Vercel project **`in`** (team `onusriit-4873`) and Neon project
   **`winter-credit-53366442`**; production branch **`production`**; current database/role.
3. Enable **Automatically delete obsolete Neon branches**. Do not enable the optional `vercel-dev`
   branch unless wanted.
4. Before connecting, **copy the current `DATABASE_URL`/`DIRECT_URL` values somewhere secure**, then
   **remove `DATABASE_URL` and `DIRECT_URL` from the Vercel Preview and Production scopes** (the
   integration manages them; conflicting vars block setup). Keep `AUTH_SECRET`,
   `NEXT_PUBLIC_SITE_URL`, and other config vars.
5. Add a **Preview-only `AUTH_SECRET`** value (new random secret) so preview sessions cannot be
   replayed in production.
6. Finish **Connect**. Confirm Vercel shows integration-managed `DATABASE_URL` /
   `DATABASE_URL_UNPOOLED`, then **redeploy production once**.
7. Push any branch/open a PR. Confirm a Neon branch `preview/<git-branch>` appears and the preview
   build passes migrations against it. Vercel preview URLs can now be tested without touching
   production. Recommended: enable **Vercel Deployment Protection** (`C-29`) because preview
   branches clone production data.
8. Tell us when connected; we verify and close `Q-028`/`R-021`.

Until step 6, **preview builds fail closed**: this is expected and protects production. Production
deployments keep working via the fallback.

## Verification (this session)

- Guard behaviour: missing injected vars -> exit 1; present -> exit 0.
- `npx prisma migrate status`: 12 migrations, schema up to date (one Neon cold-start retry).
- lint, typecheck, unit 137/137, `npm run build` - pass.
- Guest e2e against the production build - 6/6.
- Actual per-preview branch creation cannot be verified until `C-28` is installed.

## Next

Queue #2 stays **PENDING (blocked on manual install)**. After install + verification, the next
unblocked gap is **#3 slug-rename URL policy (`Q-029`)**.
