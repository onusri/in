# Uptime & Alerting Plan

**Status:** CONFIRMED — Sentry-only, free email tier (`D-160`); supersedes the Better Stack portion of `D-159`
**Last updated:** 2026-11-25

Goal: one technology for uptime + error alerts, no new vendor, free email-only. This is a launch
baseline, not a night-time wake-up service.

## 1. Why not UptimeRobot free

UptimeRobot Free is commercially allowed, but fails the basic operational needs:

- **One alert contact only** — no notify/login seats on Free; we need owner + developer.
- **5-minute checks** — with failure confirmation, detection can exceed 10 minutes.
- **No true multi-location** — multi-region checks are a paid feature.
- **SSL/domain monitoring** appears in some free feature lists but the plan comparison marks SSL as
  paid; not reliable to depend on.
- SMS/voice needs paid credits; we selected email-only anyway.

## 2. Selected setup — Sentry free Developer

| Item | Value |
|---|---|
| Vendor | **Sentry** (already on the project list; no new service) |
| Plan | Free Developer: one user, error/tracing, email alerts |
| Uptime monitor | 1 included: `https://onusri.in/api/health` |
| Interval | 1 minute |
| Check rule | HTTP 2xx; `/api/health` already returns 503 when the DB is down |
| Failure threshold | 3 consecutive failures (Sentry default), multi-region checks |
| Errors/log events | `db_unavailable` / `db_recovered` and application errors via SDK |
| Alert channels | **Email only** |
| Detection | ~3 minutes worst-case for the health monitor |

One uptime monitor is enough because Sentry's error monitoring catches `/support` and other
application failures; a separate `/support` HTTP monitor would require a paid/extra monitor.

## 3. Alert recipients

Sentry Free has one user/email. To reach both owner and developer without a paid Team plan:

- Use a private shared alias, e.g. `ops@onusri.in` (Zoho mailbox planned, `C-21`), forwarding to the
  owner and developer. Never publish this address.
- Set that alias as the Sentry account/notification email.
- If direct per-person recipients or Slack are required, upgrade Sentry Team ($26/mo); not selected.

## 4. Cost & ownership

- **$0** — Sentry Free Developer.
- Client-owned Sentry account (`D-015`, `C-26`); developer gets admin access.
- Optional later: Sentry Team ($26/mo) for multiple users/integrations, or a paid external uptime
  vendor with phone/SMS if night-time coverage is needed.

## 5. What is not covered

- No phone/SMS wake-up; email only.
- No dedicated `/support` uptime monitor (Sentry errors cover it).
- No SSL/domain expiry monitoring (Vercel auto-renews TLS; domain auto-renew is a registrar-level
  check). Review manually during monthly ops.
- No paid multi-region external monitor; Sentry uptime checks are geo-distributed.

## 6. Setup actions (after account approval)

1. Client creates/authorises the client-owned Sentry account and the shared ops email alias (`C-26`).
2. Install `@sentry/nextjs`; DSN in Vercel only; source maps; PII scrubbing.
3. Capture sanitized `db_unavailable`/`db_recovered` events with a stable tag; never send ticket
   content, phone/email, tokens or payment data.
4. Create the single `/api/health` uptime monitor; use a 3-failure threshold.
5. Create email alert rules for uptime issues, new errors/regressions and DB events; test them.
6. Add maintenance windows/quiet periods for planned migrations and record the runbook.

## 7. Runbook

1. Email alert → check Vercel status, Neon status/console, `/api/health`, Sentry issues.
2. DB issue → confirm Neon; the shell banner/support notice should be visible; wait for recovery or
   escalate to Neon support; do not restart Vercel blindly.
3. App/deploy issue → roll back in Vercel; verify `/api/health` and `/support`.
4. If down >15 minutes → notify the client owner.
5. After recovery → confirm health 200 and circuit reset; record the incident in `docs/08-meetings/`.
6. Weekly during launch/hypercare, monthly after.

## 8. Status

No account or code created yet. `C-26` covers the client-owned Sentry account and alert alias.
