# Meeting Notes — 2026-11-24 — Domain Registrar (`onusri.in`)

- **Date:** 2026-11-24
- **Type:** Decision (operations / domain)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-130`; `D-022`; `C-02`; `C-06`

---

## Problem

The domain purchase was not documented. The domain name is fixed by the client as **`onusri.in`**,
and the bridge asked whether it can be bought at Vercel or must come from GoDaddy.

## Findings

- **Vercel cannot sell `.in`.** Vercel Domains sells a fixed list of TLDs and `.in` is not on it
  (checked against Vercel's supported-domains documentation, 2026-11-24). There is no `.in`
  registration or transfer at Vercel.
- **Vercel can still host the site on an external domain.** Add `onusri.in` in Vercel, then either
  use GoDaddy DNS records or point nameservers at Vercel.
- **GoDaddy India is NIXI-accredited** for `.in`/`.co.in`, bills in INR and can issue a GST invoice —
  suitable for the client's books and `D-015` account ownership.
- **Renewal is the real cost:** ~₹899 + 18% GST per year. First-year ₹1–299 offers are conditional
  (term length, add-ons) — check the cart's renewal line and untick unneeded extras.
- A quick DNS lookup for `onusri.in` returned no resolution, which is consistent with an
  unregistered name. The bridge **checked availability at the registrar on 2026-11-24** and
  confirmed `onusri.in` is available for registration.
- BigRock and Hostinger were considered as alternatives (similar renewal band); GoDaddy chosen for
  accreditation, invoicing and client-friendliness.

## Decision

`D-130`:

- Domain: **`onusri.in`**.
- Registrar: **GoDaddy India**, bought in the **client's own account** (`D-015`, `C-03`); the
  developer receives delegated DNS access.
- Hosting/DNS: Vercel stays the host; GoDaddy DNS or Vercel nameservers; apex canonical, `www` 301
  to apex, TLS via Vercel.
- After registration: set `NEXT_PUBLIC_SITE_URL=https://onusri.in`; add SPF/DKIM/DMARC for
  Zoho Mail/ZeptoMail (`C-06`).

## Actions

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Buy `onusri.in` at GoDaddy India in the client's account; keep the GST invoice; uncheck default add-ons | Client | ASAP (before M6; avoid losing the name) |
| 2 | Grant the developer delegated DNS access (or add the provided records) | Client | After purchase |
| 3 | Add the domain in Vercel, configure apex + `www` redirect and TLS; set `NEXT_PUBLIC_SITE_URL` | Developer | After access |
| 4 | Add SPF/DKIM/DMARC before mailbox/ZeptoMail go live | Developer + Client | Before email (M1/Phase 3) |

## Open questions

- Registration is still pending; buy promptly to avoid losing the name.
- Final purchase price/term and GST invoice details are confirmed at checkout.

## Docs updated

- `07-decisions/decision-log.md` (`D-130`; pending item cleared)
- `01-discovery/open-questions.md` (domain note)
- `06-project/client-dependencies.md` (`C-02`)
- `06-project/infrastructure-status.md`
- `06-project/estimate.md`
- `04-engineering/deployment.md`; `04-engineering/stack-and-services.md`
- `05-operations/seo.md`
- `client/next-steps.md`; `client/technology-overview.md`; `client/proposal.md`
