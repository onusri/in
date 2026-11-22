# Meeting Notes — 2026-11-20 — Config-First & Admin Settings

- **Date:** 2026-11-20
- **Type:** Pre-code architecture discussion (internal)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-031`, `D-032`, `docs/04-engineering/configuration.md`

---

## Purpose

Establish a configuration-first architecture: minimise hardcoded settings and give the admin broad
control to update the store, with sensible defaults.

## Requirement (bridge person)

> "No hardcoded setting as much as possible … full admin capability to update any … just with
> default setting."

## Discussion

- Agreed with the principle, with one boundary: **admin edits values and content, not logic or secrets.**
  Otherwise the store becomes fragile and insecure.
- Clarified that "full capability to update any" is best served by **typed configuration**, not an
  arbitrary "edit everything" system:
  - simple values → typed key/value settings;
  - structured config (tax, shipping, COD, menus, pages, banners) → dedicated admin-managed tables.
- Defaults live in code so a fresh install works; overrides live in the DB and are editable in admin.
- Secrets/API keys and security invariants stay in code/env and are never admin-editable.
- Discussed the option of a visual page builder and agreed it is out of scope for v1 (complexity and
  breakage risk); layout/design logic stays in code.

## Decisions

| ID | Decision |
|---|---|
| `D-031` | Config-first: code defaults + DB overrides, admin-editable; secrets in env; admin edits values not algorithms |
| `D-032` | Pragmatic-broad editability; no visual page builder |

## Consequences

- A **settings registry** in code defines every setting (type, default, validation, permission).
- Structured config entities added to the data model (tax, shipping, COD, menus, pages, banners, flags).
- Admin gets a settings hub with RBAC, validation, audit log, and danger guards.
- The store is fully functional on seeded defaults; the client customises via admin with no deploy.

## Action items

| # | Action | Owner |
|---|---|---|
| 1 | Write `04-engineering/configuration.md` | Developer — Done |
| 2 | Extend `data-model.md` with config entities | Developer — next |
| 3 | Extend admin UI inventory + feature scope | Developer — next |
| 4 | Add settings security (audit, RBAC, no secrets) | Developer — next |
| 5 | Implement settings registry + admin in Phase 1/4 | Developer — build phase |

## Next

Continue pre-code discussions: project structure, design language, technologies/versions,
approaches, quality/ops, handover.
