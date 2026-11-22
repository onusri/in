# Meeting Notes — 2026-11-22 — Footer Polish

- **Date:** 2026-11-22
- **Type:** UI polish (UI/UX workstream, `D-074`)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-096`; `D-038`, `D-088`; `UI-21`, `UI-34`

---

## Direction

- Full UI polish of the footer.
- Legal links should sit with the copyright line.
- Add a newsletter/subscribe section.
- Use real brand/discussion data only.

## Findings

| Area | Finding | Action |
|---|---|---|
| Newsletter | Approved IA includes newsletter/WhatsApp signup (`D-038`), but no email backend exists (`UI-21`) | Added the live **WhatsApp-list** subscribe band; no fake email form |
| Legal | Privacy/Terms were stacked under About; copyright was a separate centred line | Moved legal links into a **bottom bar beside the copyright** |
| Contact | Address/hours/phones/social were plain text | Icon-led contact block (`MapPin`, `Clock`, `Phone`, `MessageCircle`, external link) |
| Focus | Global red focus ring is ~2.6:1 on olive (below 3:1) | Footer links/CTA use `brass-soft` focus outlines |
| Layout | Brand + Shop + Help + About/Legal gave an uneven right column | Brand (wider) + Shop / Help / About |

## Newsletter decision

- The **only live subscriber channel is WhatsApp** (`brand.whatsapp`, `D-088`); the site copy already
  says “Join our WhatsApp list”.
- The footer band uses that real channel. **No email input is shipped**, because collecting emails
  needs a feature-session backend: schema, consent/legal copy, double opt-in via ZeptoMail, rate
  limiting, and an admin export. That remains `UI-21`/`DEPENDENCY`.

## What changed

- `src/components/layout/site-footer.tsx`: newsletter/WhatsApp band; brand + contact icons;
  Shop/Help/About columns; legal + copyright bottom bar; `brass-soft` focus rings; 44px targets
  retained; external links keep `noreferrer`.
- Docs: `D-096`, `UI-34`, `UI-21` status, ui-inventory footer, guardrail register/ledger,
  `site-copy.md` footer copy.

## Verification

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — 38/38 pass.
- `npm run build` — pass.
- Focus utility generated with `!important`, overriding the red ring on the footer CTA.
- No public email, no Instagram, no invented business values.

## Open

- Email newsletter capture (requires feature session + `UI-21`).
- Exact official Facebook page URL still pending (`UI-21`); current link is the Facebook search.

---

## Revision — email form supersedes the WhatsApp band (`D-097`/`D-098`)

The WhatsApp newsletter band described above was removed at the bridge's direction. The footer now
holds a compact **email** signup in the brand column, backed by the new subscriber table/action,
admin list/CSV export, and unsubscribe page. Link spacing and red hover were also revised. See
`2026-11-22-newsletter-email.md`.
