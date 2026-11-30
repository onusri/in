# 2026-11-26 — Support conversation section refinement (UI/UX session)

**Attendees:** Bridge person, delivery team (UI/UX session).
**Workstream:** UI/UX polish only (`D-074`) — conversation section strictly scoped; header, account sidebar, footer, and global styles untouched (`D-076`).

## Scope boundary

- Touched: `account/support/[id]/page.tsx` header block, `support/t/[token]/page.tsx` header block, `support-message-thread.tsx`, `support-reply-form.tsx`, `support-status.ts` (additive note map).
- Untouched: global header/nav/logo, account sidebar/nav, footer, `SupportStatusBadge` (also used by the request list), `GuestLinkCopy`, routing, auth, APIs, schema, ordering.

## Data bounds (no invention)

- Shown: subject, status badge, category, opened date, **last activity** (`lastMessageAt`, already selected), linked order.
- Not shown: ticket reference code (no short code exists — only a cuid, never displayed), staff names (query does not select `authorAdmin`), response times (would need legal sign-off per `Q-018`).
- Attachments: no storage/validation/admin pipeline in `support-schema.ts` — no upload UI built.

## Changes

- Header: arrow back-link with focus ring; subject `break-words` + `text-balance`; metadata row with last activity; honest per-status note (`supportStatusNote`; `CLOSED` → `null`, panel covers it).
- Timeline: left-aligned avatar rows (brand `O` monogram for Onusri on `brass-soft/20`, neutral avatar for the customer), sender + timestamp header, `leading-relaxed` body, system events as centered dividers. Full content width on mobile.
- Composer: `Your reply` heading + thread subline; `Message` label; 5-row textarea; live `n/5000` count wired to `aria-describedby`; submit disabled while pending or empty; success remounts via `key` + `router.refresh()` from the submit action (lint-clean, no set-state-in-effect); errors stay inline with `role="alert"`.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass (restructured off the forbidden pattern). `npm test` — 122/122 pass. `npm run build` — pass.
- Manual thread/reply/responsive pass belongs with the bridge person; no loading skeleton added (no streaming boundary exists — noted, not built).

## Action items

- [ ] Bridge: visual + reply-flow pass on signed-in and guest threads at 360/768/1280 (owner: bridge).
- [ ] Attachments and staff-name display remain future backend work — not started.
