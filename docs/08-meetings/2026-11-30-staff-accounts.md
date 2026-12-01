# Meeting Notes - 2026-11-30 - Staff Accounts and DB-Backed Admin RBAC (Gap Queue #1)

- **Date:** 2026-11-30
- **Type:** Feature build - gap remediation queue #1 (`Q-025`, `FR-ADM-08`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `Q-025`; `C-24`; `D-176`; `D-013`; `D-175`

---

## Context

Only the seed created `AdminUser` rows, so the owner could not onboard support staff without
developer help (`C-24`). The gap queue selected staff management next, after the support inbox.

## Built

- `/admin/staff` - **owner-only** list with name, email, role, active status and added date; the
  signed-in owner is marked "You".
- **Add staff:** email, optional name, role (Staff/Owner). No password field - the person signs in
  with a one-time code to that email. Email is lowercased, unique and immutable after create.
- **Manage:** per-row role select and activate/deactivate (with confirmation). Inline success/error
  feedback; the Staff nav item is hidden from non-owners.
- **Guards:** an owner cannot change their own role or deactivate themselves; the last active owner
  cannot be demoted or deactivated; duplicate emails are rejected by the unique constraint.

## Security hardening (same gap)

- Admin authority is now **database-backed**: `requireAdmin`/`requireOwner` resolve the active
  `AdminUser` by session email and overlay the live role; `getAdminActor` does the same for server
  actions and export routes. All admin feature actions, settings, newsletter CSV and support staff
  actions were moved to this check.
- Consequence: deactivating a staff account or demoting an owner revokes admin access immediately,
  even if the JWT still carries the old role. The e2e proves a deactivated staff member can sign in
  as a customer but is redirected away from `/admin`.
- Settings audit actor is now the `AdminUser` id, with a Customer fallback for historical rows.

## Explicitly not included

- Invitation/notification email (MSG91 and ZeptoMail are not configured).
- Password setup (OTP-first is the model), email changes, deletion of accounts, 2FA (queue #6).
- Global admin audit log for staff changes (`FR-ADM-11` remains open); no schema change/migration.

## Verification

- `npm run lint` - pass.
- `npm run typecheck` - pass.
- `npm test` - 31 files, 137 tests pass (new staff schema + guard tests).
- `npm run build` - pass; `/admin/staff` is dynamic.
- Auth e2e (dev server): 2/2 - register plus admin journey: support inbox, create staff, deactivate,
  then deactivated staff sign-in cannot enter `/admin`; staff/customer rows removed afterwards.
- Guest e2e (prod build): 6/6.
- Prettier clean on changed files.

## Next

Queue #2 - preview DB isolation (`Q-028`/`R-021`); propose options and trade-offs before building.
