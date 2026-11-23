# 2026-11-23 — Admin settings

**Status:** CONFIRMED
**Attendees:** Bridge person, delivery team (agent)
**Scope:** Feature session — settings hub, audit log, announcement expiry (`D-108`).

## Context

Config-first is a core requirement (`D-031`/`D-032`): code defaults with DB overrides, editable in
admin. Several settings were already read by the storefront and checkout (shipping, COD, GST,
announcement) but there was no admin screen; the launch promo also needed an end date without a
deploy. This session built the settings hub around the **live** registry keys only.

## Decisions

- Exposed only the settings that are actually wired: GST default rate, free/flat shipping, COD
  enabled/cap, announcement text, and a new `system.announcementEndsAt` date.
- Paise-backed settings use rupee inputs; values are stored as integer paise.
- Registry Zod schemas remain the validation authority; the form adds inline errors and a summary.
- `Setting` saves write an append-only `SettingAudit` row with who/when/before/after. The audit page
  is owner-only and offers a one-click restore that is itself audited.
- RBAC: OWNER edits everything; STAFF may edit only `system.announcement` and
  `system.announcementEndsAt`. Owner-only changes are rejected server-side.
- Disabling COD asks for confirmation. A save with no changes reports "No changes to save."
- Announcement text is hidden after the IST end date in both the utility bar and the home band.
- Unused registry keys (store name/currency/contact email, tax-inclusive flag, SEO defaults,
  maintenance mode) are marked non-editable and stay hidden until they are wired.
- Logged `D-108`.

## What changed

- New `src/features/admin/settings-*` data layer (types, rupee/Zod helpers, queries, service,
  actions) and `/admin/settings` + `/admin/settings/audit` routes.
- Owner guard (`requireOwner`) for the audit page; admin nav Settings entry.
- New `system.announcementEndsAt` registry key and `isAnnouncementLive` helper; header and home
  respect it.
- Unit tests for rupee parsing/formatting, audit formatting, and announcement expiry.
- Documentation updated for the built hub and the audit behavior.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 73/73 pass.
- `npm run build` — pass (41 routes, including `/admin/settings` and `/admin/settings/audit`).
- Runtime check: no-change save returned `changed: []`; a STAFF change to the GST rate returned
  `FORBIDDEN`; invalid paise and an invalid calendar date returned `INVALID_SETTING`; audit log was
  empty; the existing `system.announcement` override is present.
- Smoke: `/` and `/cart` → 200 (announcement visible with no end date); `/admin/settings` and
  `/admin/settings/audit` → 307 to `/login` when signed out.

## Action items

| Action | Owner | Due |
|---|---|---|
| Set the announcement end date to 2026-11-27 in Settings (the wedding promo ends that day) | Bridge person | 2026-11-24 |
| Review the hidden registry keys (store/SEO/maintenance) for a later wiring slice | Delivery team | Before launch |
| Browser sign-off on the settings form and audit restore flow | Bridge person | 2026-11-24 |
| Coupons + content (blog/lookbook) admin | Delivery team | Next admin slices |

## Open questions

- None blocking. Maintenance mode stays hidden until a maintenance page exists; default SEO
  settings stay hidden until the root metadata reads them.
