# Meeting Notes — 2026-11-25 — Support Phase 2 (Dedicated Page)

- **Date:** 2026-11-25
- **Type:** Phased feature build — phase 2 (public/customer UI)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-155`; `D-131`; `D-154`; `FR-SUP-02`

---

## Decision

Use a **dedicated `/support` page** as the support entry point. It must be clearly different from
`/contact`:

| Page | Owns |
|---|---|
| `/support` | Order, delivery, product/sizing, payment, return and account issues; written requests and replies; signed-in history |
| `/contact` | Visits, calls, WhatsApp, bespoke consultations, and general store questions |

Both pages cross-link so the shopper lands in the right place.

## Phase 2 scope (built)

- `/support`: hero, role split ("Support or Contact?"), signed-in/guest request form, optional
  order link for signed-in customers, quick help (FAQ, shipping/returns, WhatsApp, call).
- Guest intake returns a private `/support/t/[token]` page; the link is shown on screen after
  creation with a copy control because email delivery is not live. The page is `noindex`.
- `/account/support`: signed-in request list; `/account/support/[id]`: thread + reply.
- Account **Help → Support** nav entry; header/footer/mobile links; `/support` in the sitemap.
- Contact page now links to Support for order issues and explains its own role.
- Reuse existing primitives (`Field`, `Input`, `Select`, `Textarea`, `Button`, `Badge`); no new
  colours or bespoke widgets.
- No admin inbox, attachments, email/SMS notifications, SLA timers, canned replies or help centre.

## Guest link constraint

ZeptoMail/MSG91 are not configured, so email delivery is impossible. Phase 2 shows the private link
once, with a copy button and a save warning. Email delivery is a later phase; the raw token is never
stored (only its SHA-256 hash) and is never logged.

## Verification

- `npm run lint` — pass.
- `npm run typecheck` — pass.
- `npm test` — 27 files, 120 tests pass.
- `npm run build` — pass; 49 routes including `/support`, `/support/t/[token]`, `/account/support`,
  `/account/support/[id]`.
- Page smoke: `/support` 200 with "Order support, sorted." + "Support or Contact?"; `/contact` 200
  with "Open Support"; a real guest ticket page 200 showed the subject, initial message, "Request
  received" notice and Copy link. Temporary ticket removed.
- `/account/support` remains auth-guarded; `/support/t/*` is `noindex`.
- Neon was intermittently flaky during the session; the final guest-page and page-render checks
  passed. No test data remains.

## Next phase

Phase 3 — admin support inbox: list/filter, ticket detail, staff reply, internal notes, assignment,
status changes, with role checks. No email/attachments/SLA yet.
