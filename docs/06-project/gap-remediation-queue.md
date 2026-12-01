# Gap Remediation Queue

**Status:** ACTIVE — single-gap passes; one gap per session
**Last updated:** 2026-11-30
**Source:** second-pass sweep in [`08-meetings/2026-11-30-technical-gap-analysis.md`](../08-meetings/2026-11-30-technical-gap-analysis.md) §10

Rules: work only the first `PENDING` row; plan first and wait for "go"; document same session
(decision log, affected docs, meeting note, this queue). Client-blocked work stays `PENDING` with
its blocker named — never guessed.

| # | Gap | Ref | Status |
|---|---|---|---|
| 0 | **Admin support inbox UI** — `/admin/support` list + thread screen on the existing support service (statuses, assignment, internal notes, audit trail). No email/SLA/attachments | `D-131` v1-Must, `FR-SUP-01`–`07` | DONE (`D-175`, 2026-11-30) |
| 1 | **Staff account management** — admin-only `/admin/staff`: create/deactivate `AdminUser`, role select, no password UI (OTP-first); owner-only RBAC | `Q-025`, `C-24` | DONE (`D-176`, 2026-11-30) |
| 2 | **Preview DB isolation** — stop preview deploys running `migrate deploy` against production Neon; production-only migrate gate or Neon branch-per-preview (propose trade-offs first) | `Q-028`, `R-021` | PENDING (blocked: install Neon-Managed Vercel integration `C-28`; fail-closed guard shipped `D-177`) |
| 3 | **Slug-rename URL policy** — redirect table or auto-redirect on rename for category/collection/product slugs; keep admin edits SEO-safe | `Q-029` | PENDING |
| 4 | **DPDP data rights** — account-deletion request flow, purge job for `deletedAt` + cart/challenge/bucket rows, retention aligned to `Q-018` (else blocking) | `Q-027` | PENDING |
| 5 | **Launch scale plan** — Neon tier + pool sizing + documented runnable load test for `NFR-SCALE-01`; ADR if hard to reverse | `Q-030`, `R-020` | PENDING |
| 6 | **Ops hygiene pass** — order-export CSV, low-stock admin alert, engines pin (Node 24 CI vs Vercel 26), `dependabot.yml`, PII-logging review, admin 2FA accept/defer decision | gap sweep §10 | PENDING |
| 7 | **Order/invoice numbering** — generation logic + GST invoice series; **blocked on CA format** (`Q-026`), otherwise folds into the Razorpay checkout milestone | `Q-026` | PENDING (blocked) |

## Pass log

- 2026-11-30 — queue created from the second-pass sweep. First PENDING: **#0 admin support inbox**.
- 2026-11-30 — **#0 built and verified** (`D-175`): `/admin/support` list + thread, internal notes,
  public/internal replies, status/priority/assignment controls, admin actor bridge. Auth e2e extended
  to cover the inbox. Next PENDING: **#1 staff account management** (`Q-025`).
- 2026-11-30 — **#1 built and verified** (`D-176`): owner-only `/admin/staff` create/role/
  activate-deactivate, OTP-first, self + last-owner guards; admin authorization is now database-backed
  so deactivation/demotion revokes access immediately. Next PENDING: **#2 preview DB isolation**
  (`Q-028`) — propose trade-offs first.
- 2026-11-30 — **#2 approach chosen** (`D-177`): Neon-Managed Vercel integration branch-per-preview.
  Code shipped: `DATABASE_URL_UNPOOLED` precedence, preview build/runtime fail-closed guards,
  `vercel.json` guard step, `.env.example` + docs. **Blocked on manual install `C-28`**; preview
  builds intentionally fail until the integration is connected. Next PENDING after install:
  **#3 slug-rename URL policy** (`Q-029`).
