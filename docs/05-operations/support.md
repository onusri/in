# Customer Support

**Status:** CONFIRMED (v1 model, `D-131`); operating targets to be tuned after launch
**Last updated:** 2026-11-30

> **Build status (`D-154`/`D-155`/`D-175`):** phase 1 backend core is built (ticket/message schema,
> guest token hashing, status rules, internal-note filtering, rate limits, tests). Phase 2 is built:
> dedicated `/support` intake, guest private link, `/account/support` history and thread/reply UI.
> Phase 3 admin inbox is built (`D-175`): filtered `/admin/support` list, ticket thread with internal
> notes, public/internal replies, status/priority/assignment controls. Staff actions are audited on
> the ticket timeline (status public; priority/assignment internal). Attachments, email
> notifications, SLA timers, canned responses and the help centre are not built yet.

v1 support is **in-house**: a ticket inbox in the admin, a public help centre, and WhatsApp/phone
during store hours. No live chat, WhatsApp Business API automation, or AI assistant in v1.

## 1. Model & channels

| Layer | v1 |
|---|---|
| Primary channel | Website support ticket (contact page, help centre, order detail/tracking, footer) |
| Urgent / offline | WhatsApp click-to-chat and phone during store hours; staff log a ticket after the conversation |
| Email | Transactional notifications only — new ticket, replies, status changes (ZeptoMail). No public email required (`D-088`) |
| Self-serve | Help centre articles, FAQ, order tracking |
| Staff | Client team, Mon–Sat 10:00–19:00 (store hours, `D-088`), using the admin support inbox; the owner creates/deactivates their accounts at `/admin/staff` (`D-176`) |
| Developer | Builds and trains; fixes technical defects during hypercare — not first-line customer support |

## 2. Response targets

| Signal | Target |
|---|---|
| Auto-acknowledgement | Immediate ticket confirmation; out-of-hours message states when a human replies |
| First human response | ≤ 4 business hours |
| Order / delivery issues | Resolution ≤ 2 business days where possible |
| Grievance acknowledgement | ≤ 48 hours (Consumer Protection (E-Commerce) Rules, 2020) |
| Grievance resolution | ≤ 1 month (same rules) |
| Returns / exchange | Per the 7-day policy (`D-023`) |
| Reopen window | 7 days after resolved (proposed) |

> Compliance wording, retention and the grievance-officer details need the client's CA/legal
> confirmation (`Q-018`); do not publish legal claims before that.

## 3. Ticket lifecycle

- **Categories:** Order & delivery, Product & sizing, Returns & exchange, Payment, Bespoke/custom,
  Other.
- **Statuses:** New → Open → Awaiting customer → Resolved → Closed (reopenable within 7 days).
- **Priority:** Normal; High (order blocked, damage, payment issue); Urgent (payment captured
  without order, suspected fraud, legal threat, data breach).
- **Fields:** customer, contact details, optional order link, category, assignee, internal notes,
  image attachments, timestamps.
- **Guest access:** secure emailed link (no account required). Order linking requires a signed-in
  customer or order number + email verification.

## 4. Permissions, privacy & security

- Staff access is role-based (`FR-ADM-08`) and owner-managed (`D-176`); deactivation revokes admin
  access immediately. Ticket actions are captured on the ticket timeline (`D-175`); a global admin
  audit log remains open (`FR-ADM-11`).
- Public intake is rate-limited and spam-protected; validation is server-side.
- Never request card/UPI credentials, OTPs or bank details in a ticket; such knowledge is never
  stored.
- Attachments: images only, validated type/size, stored privately with signed access (ImageKit).
- PII is minimised in logs and excluded from analytics; no ticket content in marketing tooling.
- Access is revoked and keys rotated at handover.

## 5. Staffing & escalation

1. **Client staff** — first response and resolution within targets; canned responses for repeat
   questions.
2. **Owner (client)** — refunds, exceptions, grievance officer role, policy decisions.
3. **Developer** — technical defects only (payment/order/website bugs), during hypercare.

Escalate immediately: payment captured without an order, suspected fraud, legal threat, or suspected
data breach. Record the escalation in the ticket and notify the owner.

## 6. Metrics & review

- Volume by category, first-response time, resolution time, reopened rate, top help-centre gaps.
- CSAT survey is a should-have (`FR-SUP-11`), not a launch blocker.
- Review weekly during hypercare, monthly after launch; feed article gaps into the help centre.

## 7. Out of scope for v1

Live chat widget; WhatsApp Business API automation/templates; AI support assistant; self-service
returns portal; IVR/phone system; multilingual support. Revisit once launch volume is known.

## 8. Related

`D-131`; `FR-SUP-*` in `02-product/feature-scope.md`; `01-discovery/requirements.md`; `C-23`/`C-24`;
`Q-018`; `D-023`; `D-088`; `D-109`; `08-meetings/2026-11-24-customer-support.md`.
