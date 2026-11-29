# Meeting Notes — 2026-11-25 — Uptime Monitoring Plan

- **Date:** 2026-11-25
- **Type:** Planning (no code/accounts created)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `Q-023`; `D-158`; `D-159`/`D-160`; `C-26`; `05-operations/monitoring.md`

---

## Requirement

Point an external uptime monitor at `/api/health`, alert on 503s and log events, and keep the
monitoring path independent of Vercel/Neon. Must be reliable and low-maintenance.

## Recommendation

- **Sentry only** (already on the project list, not created): application errors + sanitized
  `db_unavailable`/`db_recovered` events + one geo-distributed uptime monitor on the free Developer
  plan; email alerts.
- **UptimeRobot free rejected:** one alert contact, 5-minute checks, no true multi-location,
  SSL/domain not dependable on free.
- No Better Stack, no PagerDuty/Opsgenie, no Vercel-only checks, no GitHub cron, no self-hosted
  monitor.

## What is monitored

- `/api/health` — 1-minute Sentry monitor, 2xx expected (503 when DB down), 3-failure threshold.
- `/support` and application failures — covered by Sentry error monitoring, not a second uptime
  monitor.
- SSL/domain expiry — manual monthly check (Vercel auto-renews TLS; registrar auto-renews domain).

## What changes vs the current list

- **No new vendor:** only Sentry (already listed) needs to be created.
- **Neon alerts:** enable them as a second signal; no new account.

## Decision (`D-160`)

- **Sentry only**, Free Developer tier. **UptimeRobot free rejected**: one alert contact, 5-minute
  checks (~10+ min detection), no true multi-location, SSL/domain not dependable on free.
- One Sentry uptime monitor on `/api/health` at 1-minute intervals, 3-failure threshold, multi-region.
- Sentry error/tracing covers `/support` and application failures; sanitized
  `db_unavailable`/`db_recovered` events are email alerts.
- Email-only; no phone/SMS. Sentry Free has one user, so use a private shared `ops@` alias forwarding
  to owner + developer; never publish it.
- No Better Stack, no UptimeRobot, no PagerDuty.
- Accepted limitations: email does not wake someone at night; no standalone `/support` uptime monitor;
  SSL/domain expiry is a monthly manual check.
- Client-owned Sentry account + shared alias required (`C-26`). No account or code created yet.

## Next steps

1. Client creates/authorises the client-owned Sentry account and shared alert email alias (`C-26`).
2. Install Sentry SDK, scrubbed events, source maps.
3. Create the `/api/health` monitor, email alert rules and test notifications.
4. Add maintenance windows/runbook; update infrastructure/estimate docs.
