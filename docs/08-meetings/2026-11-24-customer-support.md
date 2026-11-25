# Meeting Notes — 2026-11-24 — Customer Support System

- **Date:** 2026-11-24
- **Type:** Scope discussion + decision
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-131`; `FR-SUP-*`; `05-operations/support.md`; `C-23`/`C-24`; `Q-018`; `CR-001`

---

## Problem

Customer support was absent from v1 scope. The site had a contact page, WhatsApp link, FAQ and order
tracking, but no ticket inbox, help centre, SLA or grievance process — a gap for trust, repeat
business and Indian e-commerce compliance.

## Options considered

| Option | Verdict |
|---|---|
| In-house admin support inbox + help centre, WhatsApp/phone routing | **Chosen** — order context stays in our stack, no per-agent SaaS fees, fits the client's team |
| Freshdesk / Zendesk | Rejected for v1 — per-agent cost, duplicate customer/order integration, data leaves the stack |
| Live chat widget | Deferred — staffing, consent and design cost not justified at launch volume |
| WhatsApp Business API | Deferred — Meta verification, template/conversation costs; click-to-chat now |
| AI assistant | Deferred — cost/risk; needs real ticket volume first |

## Decision (`D-131`)

- **v1 Must:** in-house **support inbox** — website tickets linked to customer/order, categories,
  statuses (new/open/awaiting customer/resolved/closed), priority, assignment, internal notes,
  threaded replies, image attachments (private/signed URLs), SLA due/overdue timers, canned
  responses; **guest secure reply links**; email notifications via ZeptoMail; public **help centre**
  with admin-managed articles, search and SEO; **grievance officer** contact and response policy.
- **Channels:** website ticket primary; WhatsApp click-to-chat and phone during store hours; staff
  log offline conversations as tickets; auto-acknowledgement outside hours.
- **Staffing:** client team runs support Mon–Sat 10:00–19:00; the developer builds, trains and fixes
  defects only.
- **Targets:** first human response ≤ 4 business hours; order issues ≤ 2 business days where
  possible; grievance acknowledgement ≤ 48h and resolution ≤ 1 month, pending legal confirmation
  (`Q-018`).
- **Deferred:** live chat, WhatsApp Business API automation, AI assistant, self-service returns,
  CSAT (should-have).
- **Security:** RBAC + audit, rate-limited intake, private attachments, no card/OTP secrets in
  tickets.
- **No code this session**; build enters the feature workstream (admin support module, then help
  centre).

## Change request — draft `CR-001`

Format per `06-project/communication-plan.md`:

```
CR-001 — Customer support system (in-house inbox + help centre)
Requested by / date: Bridge / 2026-11-24
What changes: adds v1 Must support scope — admin ticket inbox, guest links,
  notifications, help centre, grievance policy, support training.
Why: gap identified; trust, retention and consumer-protection compliance.
Impact: scope · timeline (+/- days) · cost (+/- ₹) — TBD; assess before build.
Decision: approved in principle (`D-131`); formal client sign-off pending.
```

## Actions

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Issue `CR-001` and updated SOW/proposal wording to the client | Bridge | Before build |
| 2 | Build support inbox (tickets, statuses, assignment, notes, attachments, SLA, canned replies) | Developer | Next feature workstream |
| 3 | Build help centre (admin articles, search, SEO) | Developer | After inbox |
| 4 | Support notification emails via ZeptoMail | Developer | With inbox |
| 5 | Provide grievance officer name/designation/contact and approve the support policy | Client | Before M6 (`C-23`) |
| 6 | Nominate support staff; train on the inbox; hand over the support runbook | Client + Developer | Before launch (`C-24`) |

## Open questions

- `Q-018` — grievance officer details, support hours confirmation, retention period, legal review
  of response targets.
- `C-21` — support mailbox/alias for notifications and replies (client has no public email).
- Commercial/timeline treatment of the added scope — bridge decides via `CR-001`.
- `onusri.in`-based VS `D-088`: keep phone/WhatsApp public; no public email unless the client
  approves one.

## Docs updated

- `07-decisions/decision-log.md` (`D-131`)
- `01-discovery/requirements.md` (`FR-SUP-*`, `NFR-SUP-01`)
- `01-discovery/open-questions.md` (`Q-018`)
- `02-product/feature-scope.md`; `02-product/roadmap.md`
- `05-operations/support.md` (new)
- `06-project/client-dependencies.md` (`C-23`/`C-24`); `06-project/timeline.md`; `06-project/risks.md`
- `docs/README.md`
- `client/next-steps.md`
