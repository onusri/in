# Meeting Notes — 2026-11-25 — Support Backend Phase 1

- **Date:** 2026-11-25
- **Type:** Phased feature build — phase 1 (backend only)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-154`; `D-131`; `FR-SUP-01`/`03`/`04`/`05`; `PRISMA` migration

---

## Phase plan

1. **Phase 1 (this session):** data model + domain services + validation + tests. No UI.
2. **Phase 2:** public intake form and signed-in/guest ticket pages (read + reply).
3. **Phase 3:** admin support inbox (list, filters, ticket detail, assign, status, internal notes).
4. **Phase 4:** attachments, email notifications, SLA timers, canned replies; help centre separately.

Each phase stops for review before the next. No UI or notification behaviour is implied early.

## Phase 1 scope (built)

- `SupportTicket`, `SupportMessage` and support enums (`SupportCategory`, `SupportStatus`,
  `SupportPriority`, `SupportAuthorType`).
- Signed-in and guest ticket creation; contact snapshot; optional order link checked against the
  owner's order.
- Guest access token: 32 random bytes, SHA-256 hash stored, raw token returned only on creation.
- Threaded messages with staff internal notes hidden from customers/guests.
- Staff assignment to an active `AdminUser`; system messages for status/priority/assignment changes.
- Intake rate limits: 3 guest tickets / 10 min per contact email or phone; 5 per customer.
- Zod schemas, status rules, token helpers and message visibility helpers; unit tests.

## Explicit non-goals for phase 1

- No public or admin UI.
- No email/SMS notifications (ZeptoMail/MSG91 are not configured).
- No attachments (ImageKit is not provisioned).
- No SLA timers, canned replies, help-centre articles or canned status automation.
- No IP-based limits (would need request context; tracked with support hardening).
- No guest order linking (requires a verified order-number flow; later phase).

## Rules chosen from `D-131`

- **Staff transitions:** NEW → OPEN/RESOLVED; OPEN → AWAITING_CUSTOMER/RESOLVED; AWAITING_CUSTOMER →
  OPEN/RESOLVED; RESOLVED → CLOSED/OPEN; CLOSED → OPEN.
- **Customer/guest reply:** reopens AWAITING_CUSTOMER or RESOLVED to OPEN; blocked on CLOSED.
- **First public staff reply:** opens NEW.
- **Internal staff note:** no status change and never visible to the customer.
- **System messages:** status changes are customer-visible; assignment/priority changes are internal.

## Verification

- Prisma schema valid; migration `20261125175135_add_support_tickets` applied; client generated.
- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 27 files, 120 tests pass (new: support status, token, schema, visibility).
- `npm run build` — pass; 47 routes.
- Service smoke (unpooled connection after transient Neon pooler failures): guest create → token
  hash stored ≠ raw token → guest read → staff internal note hidden from guest → status transitions
  → customer reply reopened → closed message rejected → final status CLOSED. Temporary ticket and
  staff account removed; no phase-2 code started.

## Next phase — needs a decision before building

- Intake entry point: contact page vs a dedicated support page.
- Guest secure-link delivery: show the raw link once on screen now, then email it when ZeptoMail is
  live (no email integration in phase 2).

