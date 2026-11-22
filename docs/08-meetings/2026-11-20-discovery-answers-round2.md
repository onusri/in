# Meeting Notes — 2026-11-20 — Discovery Answers (Round 2)

- **Date:** 2026-11-20
- **Type:** Discovery Q&A (round 2)
- **Attendees:** Bridge person (as client), Developer (agent)
- **Related:** `D-022`…`D-028`; `docs/01-discovery/open-questions.md`

---

## Purpose

Resolve the remaining non-blocking discovery questions (domain, returns, COD fraud, courier, OTP,
made-to-order, legal) so checkout, fulfilment, and compliance can be specified.

## Answers → decisions

| Question | Answer | Decision |
|---|---|---|
| Q-008 Domain & migration | No domain yet — register new | `D-022` |
| Q-009 Returns | 7-day returns + size exchange; bespoke non-returnable; customer pays unless defective | `D-023` |
| Q-010 COD fraud | OTP confirmation + ₹10,000 cap; prepay above cap; block repeat cancellers | `D-024` |
| Q-011 Courier | Shiprocket (COD remittance + tracking API) | `D-025` |
| Q-012 OTP provider | MSG91 (+ DLT) | `D-026` |
| Q-013 Made-to-order | Mix of ready-to-ship and made-to-order with lead times | `D-027` |
| Q-015 Legal pages | Developer drafts; client approves with CA/legal | `D-028` |

## Impact

- Checkout/fulfilment rules are now fully specified (tax approach, shipping preset, COD cap/OTP,
  returns, courier).
- Data model already supports `isMadeToOrder` + `leadTimeDays`; will be used per `D-027`.
- Legal pages move from client-provided to **developer-drafted, client-approved**, reducing client load.
- Remaining before launch are **client deliveries**, not decisions: domain registration (C-02),
  GST/HSN table (C-13), SKU data (C-08), photography (C-09), size charts (C-10), brand kit (C-18),
  Shiprocket/MSG91 accounts (C-17/C-05).

## Action items

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Register domain; provide registrar/DNS access | Client | Before M6 |
| 2 | Provide GST/HSN rate table | Client (CA) | Before M3 |
| 3 | Provide SKU data, photos, size charts | Client | Before M2 |
| 4 | Deliver brand kit | Client | ~2 weeks |
| 5 | Create Shiprocket + MSG91 accounts (+ DLT) | Client | M1–M3 |
| 6 | Update integrations/security/config docs | Developer | Done |
| 7 | Draft legal page templates | Developer | M5–M6 |

## Next

Discovery is complete except deferred `Q-014` and client deliveries. Next gate: **proposal/SOW
sign-off → Phase 1 Foundation** (no code until explicit go-ahead, `D-012`).
