# Meeting Notes — 2026-11-20 — Proposal Sign-off (Code Hold)

- **Date:** 2026-11-20
- **Type:** Sign-off / approval
- **Attendees:** Bridge person (as client), Developer (agent)
- **Related:** `D-029`; `docs/06-project/estimate.md`; `docs/06-project/client-dependencies.md`

---

## Purpose

Confirm whether the client approves the proposal and scope, and whether development should start.

## Decision

**Approved — but hold code.** The client accepts the proposal and scope (`D-029`), but does not want
application code started until the brand kit (and content) arrives.

## Impact

- Phase 0 (Discovery) is **complete**; the decision log has no open questions.
- Phase 1 (Foundation) is **queued**, to start on client go-ahead after the brand kit (C-18).
- Nothing is left "pending" on the developer side; the remaining items are **client deliveries**.

## What unlocks the start

| Item | Needed for | Owner | Status |
|---|---|---|---|
| Brand kit (C-18) | Phase 1 design system | Client | Outstanding (~2 weeks) |
| SKU data (C-08) | M2 catalogue | Client | Outstanding |
| Photography (C-09) | M2 | Client | Outstanding |
| Size charts (C-10) | M2 | Client | Outstanding |
| GST/HSN table (C-13) | M3 checkout | Client (CA) | Outstanding |
| Domain (C-02) | M6 launch | Client | Outstanding |
| Shiprocket + MSG91 accounts | M3 | Client | Outstanding |

## Action items

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Send brand kit; notify developer to begin Phase 1 | Client | ~2 weeks |
| 2 | Send SKU data, photos, size charts | Client | Before M2 |
| 3 | Send GST/HSN table | Client (CA) | Before M3 |
| 4 | On brand kit arrival: kick off Phase 1 (repo, schema, auth, design system) | Developer | On go-ahead |

## Next

On brand-kit delivery, the client gives explicit go-ahead and **Phase 1 Foundation** begins.
Until then, no code (per `D-012` and `D-029`).
