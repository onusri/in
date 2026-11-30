# 2026-11-26 — Support page polish (UI/UX session)

**Attendees:** Bridge person, delivery team (UI/UX session).
**Workstream:** UI/UX polish only (`D-074`) — no new features/routes/data; guardrails binding (`D-076`).

## Brief

Refine `/support` to premium concierge feel. Hard constraint: preserve the finalized palette, logo, header/nav, typography, and design language. Refinement, not redesign.

## Inspection

- `src/app/(storefront)/support/page.tsx` — server page: hero, signed-in banner, degraded fallback, `SupportRequestForm`, sidebar (Support-or-Contact, Quick help, No-account-needed). Auth via `auth()` + `withDbRead` fallbacks.
- `src/features/support/components/support-request-form.tsx` — `useActionState(createSupportTicketAction)`: name, email/phone (guest only), topic (`supportCategoryLabels` values unchanged), related order (signed-in only), subject, message; inline `Field` errors + `role="alert"` summary; success redirects to `/account/support/[id]?created=1` or `/support/t/[token]?created=1` with confirmation there.
- Schema (`support-schema.ts`) has no attachment fields — no upload backend. Per brief §10, no fake upload UI was built.

## Changes (polish only)

- Hero: `max-w-3xl space-y-3` → `max-w-2xl space-y-4`; heading kept (`Order support, sorted.`), added `text-balance`; contact link gains underline offset + focus ring.
- Signed-in banner: `flex-col sm:flex-row` so the message and `View your requests` stack cleanly on mobile; button keeps `secondary/sm`, gains `shrink-0`.
- Form: grouped into `Your details` / `Request details` sections with divided uppercase headings (`border-t border-border`); padding `p-6 sm:p-8`; topic gains `Choose the closest match.` hint and renders full-width when no orders are linked (previously a narrow half-width select); order/subject/message logic untouched.
- Submit: `md` → `lg`, `w-full sm:w-auto`; existing `isLoading`/`disabled` (double-submit guard) preserved; privacy note keeps focus-visible link.
- Sidebar: Support/Contact split gains a divider; all quick-help rows keep 44px targets, gain `transition-colors` + focus rings; no routes invented (FAQ, Shipping & Returns, WhatsApp, Call only — no care guide exists).
- Success/error: unchanged behaviour — inline errors + redirect-to-thread confirmation with ticket reference preserved.

## Not built (needs backend)

- File/image attachments (product/damage photos): no storage, validation, or admin preview pipeline exists. Tracked under `UI-24` availability/coupon/pagination dependency bucket; needs a real upload design (ImageKit/S3, size/type limits, admin view) before any UI.

## Verification

- `npm run typecheck` — pass. `npm run lint` — pass. `npm test` — 122/122 pass. `npm run build` — pass (`/support`, `/support/t/[token]` intact).
- Responsive/a11y: two-column desktop → stacked mobile via existing grid; 44px quick-help rows; focus rings on all links/buttons; `aria-labelledby` sections; native `Select`/`Field` primitives reused; no new colours or fonts.

## Follow-up: hero blank area on desktop

- Bridge: the `max-w-2xl` hero left the rail column empty on desktop.
- Fix (same session, `D-162` scope): hero now sits on the same `1fr / 20rem` grid as the form/sidebar; the right cell holds a factual `What happens next` card (send request → reply in thread → follow via account/private link). Same surface/border tokens, accent icons, no new colours, routes, or data.

## Action items

- [ ] Bridge: visual pass at 360/768/1280 on `/support` signed-in + guest (owner: bridge).
- [ ] Decide later: attachment backend scope (owner: bridge/product) — not started in this session.
