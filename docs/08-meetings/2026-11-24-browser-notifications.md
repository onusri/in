# Meeting Notes — 2026-11-24 — Browser Push Notifications

- **Date:** 2026-11-24
- **Type:** Scope decision (v1.1, no build)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-143b`; `FR-NTF-*`; `05-operations/notifications.md`; `C-25`; `Q-020`

---

## Decision

Use **Firebase Cloud Messaging (FCM)** for browser push notifications, after launch (**v1.1**, not a
launch blocker), for **guests and signed-in customers**, with a **clear consent prompt on visit**.

Scope includes: back-in-stock alerts, new arrivals/collection drops, price-drop/offer alerts, order
status updates (supplement to email/account), and wishlist reminders (signed-in only).

## Constraints captured

- **Consent-first:** custom soft prompt on visit; the browser permission dialog is triggered only by
  an explicit click (user gesture). No auto-request on load; no nagging; consent version/time stored.
- **iOS Safari:** push requires iOS 16.4+ and **Add to Home Screen**; regular tabs can't receive
  push. The UI must say so honestly.
- **Guests:** anonymous device tokens; linked/merged to the account on sign-in.
- **Quality:** per-category preferences, quiet hours, frequency caps, dedupe, expiry for
  back-in-stock requests; marketing categories default off.
- **Security/privacy:** FCM service account server-only; token endpoints rate-limited; no PII in
  payloads; unsubscribe deletes tokens; privacy policy update and DPDP review.
- **Fallbacks:** email and account order pages remain authoritative; push never blocks commerce.
- **Ownership:** client-owned Firebase project (`D-015`); developer delegated access.
- **No build this session.** Admin campaign sending, metrics and the consent UI enter the v1.1 work.

## Options considered

| Option | Verdict |
|---|---|
| Firebase Cloud Messaging (chosen by bridge) | Standard Web Push under the hood; easy Chrome/Android delivery; adds a Google/Firebase dependency and SDK |
| Self-hosted Web Push + VAPID | Leaner and portable, no Firebase; not chosen |
| Third-party push SaaS | Rejected for v1.1 — cost, data processor, lock-in |

## Actions

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Create the client-owned Firebase project (Spark), register the web app, Web Push certificate, service account | Client | When v1.1 starts (`C-25`) |
| 2 | Build service worker + token registration/linking, preferences, consent UI | Developer | v1.1 |
| 3 | Back-in-stock subscriptions on PDP; new-arrival/price-drop campaigns; wishlist reminders; order-status pushes | Developer | v1.1 |
| 4 | Update privacy policy/legal drafts for push consent + Firebase | Developer + Client | Before v1.1 release |
| 5 | Test Chrome/Android, Firefox, Safari macOS, iOS Home Screen allow/deny/dismiss/withdraw | Developer | v1.1 |
| 6 | Confirm quiet-hours defaults, guest-token retention and campaign approval | Client | Before v1.1 build |
| 7 | Assess commercial treatment (`CR-002`) if v1.1 is outside the retainer | Bridge | Before build |

## Open questions

- `Q-020` — Firebase project ownership timing, quiet-hours defaults, guest token retention, admin
  approval for marketing pushes, DPDP/privacy review.
- Admin UI for campaigns: single send, scheduling, audience preview — final shape in v1.1 design.

## Docs updated

- `07-decisions/decision-log.md` (`D-143b`)
- `01-discovery/requirements.md` (`FR-NTF-*`, `NFR-NTF-01`)
- `01-discovery/open-questions.md` (`Q-020`)
- `02-product/feature-scope.md`; `02-product/roadmap.md` (Phase 7 / v1.1)
- `05-operations/notifications.md` (new); `05-operations/integrations.md`
- `04-engineering/security.md`; `04-engineering/stack-and-services.md`
- `06-project/client-dependencies.md` (`C-25`); `06-project/risks.md` (`R-017`/`R-018`);
  `06-project/estimate.md`
- `docs/README.md`; `client/technology-overview.md`
