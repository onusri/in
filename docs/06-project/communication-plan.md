# Communication & Change Management

**Status:** PROPOSED
**Last updated:** 2026-11-20

Clear, documented communication prevents scope disputes on a solo build.

---

## Cadence

| Ritual | When | Channel | Output |
|---|---|---|---|
| Kickoff | Once (M0) | Call/video | Signed scope + docs |
| Weekly check-in | Weekly | Call/video (30 min) | Demo + status; notes in `docs/08-meetings/` |
| Async updates | As needed | WhatsApp/email | Logged decisions |
| Milestone review | End of each phase | Call/video | Sign-off per exit criteria |
| Go-live review | M6 | Call/video | Launch approval |

## Channels

- **Primary:** WhatsApp or email (client preference — confirm).
- **Decisions:** always mirrored into `docs/07-decisions/decision-log.md` same day.
- **Files:** Google Drive / shared link for assets; repo for code.
- **Urgent/incident (post-launch):** phone call, then written summary.

## Response expectations

- Developer: acknowledges decisions/questions within 1 business day.
- Client: answers blocking questions and reviews within 3 business days.
- Delays on either side shift the timeline and are noted in the weekly report.

## Status reporting (weekly)

1. **Done** this week (mapped to requirements/milestones)
2. **Next** week
3. **Blockers** (questions/items needed from client)
4. **Decisions needed** (with options + recommendation)
5. **Risks** updated

## Decision protocol

1. Any meaningful choice is proposed with options and a recommendation.
2. Client/developer agrees in writing (chat/email is acceptable).
3. Logged as `D-NNN` in `docs/07-decisions/decision-log.md` **the same day**.
4. Affected docs updated immediately; stale docs fixed, not left to drift.

## Change management (scope)

A **change request (CR)** is required for:
- Adding/removing any v1 **Must** item
- Changes after a milestone sign-off
- New integrations or features not in `feature-scope.md`

CR format:

```
CR-NNN — <title>
Requested by / date:
What changes:
Why:
Impact: scope · timeline (+/- days) · cost (+/- ₹)
Decision: approve / defer / reject  (logged as D-NNN)
```

No work begins on a CR until approved and logged.

## Escalation

- Disagreement on scope → refer to signed SOW + this document.
- Delay caused by client dependencies → timeline re-baselined in writing.
- Payment overdue >14 days (after one reminder) → work pauses.

## Handover

- Credentials via password manager (never plain chat).
- Written handover doc: how to add products, fulfil orders, publish content, where things live.
- 1 recorded training session + 2–4 weeks hypercare.
