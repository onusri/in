# Meeting Notes - 2026-11-30 - Admin Support Inbox (Gap Queue #0)

- **Date:** 2026-11-30
- **Type:** Feature build - gap remediation queue #0 (`D-131` v1 Must)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-131`; `D-154`; `D-155`; `D-175`; `FR-SUP-01`–`07`; `NFR-SUP-01`; `Q-025` next

---

## Context

The second-pass sweep found the admin support inbox missing even though the ticket domain, customer
UI, guest links and staff service already existed (`D-154`/`D-155`). The bridge created an ordered
gap-remediation queue and approved building it first.

## Built

- `/admin/support`: filtered list (status, priority, assignee incl. unassigned, search across
  subject/contact/order), newest activity first, result count, empty state.
- `/admin/support/[id]`: subject/status/priority/category header; full thread including internal
  notes; contact and linked-order context; reply composer with public/internal toggle; status,
  priority and assignee controls limited to documented transitions.
- Admin nav entry and reusable priority badge (`SupportStatusBadge` reused).
- Closed tickets accept internal notes only until reopened.

## Auth bridge (found during the live e2e)

Auth sessions identify the **Customer** row (`session.user.id`), not `AdminUser`. The support staff
service expects `AdminUser.id` for assignments and message authors. Added `findAdminActor` /
`requireAdminActor` in `features/admin/auth.ts` (lookup by session email, active-only) so admin pages
and actions use the correct staff id; server actions still re-check role and active status.

## Reuse and audit

- Reuses `getSupportTicketForStaff`, `addSupportMessage`, `updateSupportTicket`; no schema change or
  migration.
- Staff replies store `authorAdminId`; status changes write a public system message; priority and
  assignment changes write internal system messages (`D-154`). That is the ticket-level audit
  trail. A global admin audit log remains unbuilt (`FR-ADM-11`) - noted, not touched.
- Internal notes are filtered server-side for customers/guests and defensively in the shared thread;
  the staff view labels the author and marks internal notes.

## Verification

- `npm run lint` - pass.
- `npm run typecheck` - pass.
- `npm test` - 29 files, 128 tests pass (new filter tests + transition-list test).
- `npm run build` - pass; `/admin/support` and `/admin/support/[id]` are dynamic.
- Auth e2e (dev server): 2/2 - register journey plus admin login -> guest ticket -> inbox search ->
  thread -> internal note -> status change, with the ticket removed afterwards.
- Guest e2e (prod build): 6/6.
- Prettier clean on new/changed files.

## Deferred (later `D-131` phases)

Email notifications, SLA due/overdue timers, attachments, canned responses, help centre, unread
counts/dashboard widget, pagination. Order/invoice numbering stays `Q-026` (blocked).

## Next

Queue #1 - staff account management (`Q-025`), pending bridge "go".
