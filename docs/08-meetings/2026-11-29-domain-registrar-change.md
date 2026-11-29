# Meeting Notes — 2026-11-29 — Domain Registrar Change (`onusri.in`)

- **Date:** 2026-11-29
- **Type:** Decision (operations / domain)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-162`; supersedes registrar portion of `D-130`; `D-022`; `C-02`; `C-06`

---

## Change

Domain stays **`onusri.in`**. Registrar changes from GoDaddy India (planned in `D-130`) to **WordPress.com** — client bought it there in the client's own account (`D-015`).

Vercel still cannot sell `.in` and stays the host.

## Findings

- WordPress.com domains support custom DNS (A/CNAME/TXT/MX) and nameserver change; Vercel connection works via either:
  1. Keep WordPress.com nameservers + add Vercel A (`76.76.21.21`) / CNAME records, or
  2. Switch nameservers to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
- Before any nameserver switch, copy all existing DNS records (MX for mailbox, TXT for verification/SPF/DKIM, subdomains).
- Email plan unchanged: Zoho Mail (human inbox) + ZeptoMail (transactional/OTP-fallback). Add SPF/DKIM/DMARC after Vercel connection (`C-06`).

## Decision

`D-162` (CONFIRMED).

## Actions

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Confirm `onusri.in` expiry/renewal price + invoice/receipt in WordPress.com account | Client | ASAP |
| 2 | Grant developer DNS access (or add provided records) | Client | Before Vercel connection |
| 3 | Add domain in Vercel, configure apex + `www` 301 + TLS; set `NEXT_PUBLIC_SITE_URL=https://onusri.in` | Developer | After access |
| 4 | Add SPF/DKIM/DMARC before mailbox/ZeptoMail go live | Developer + Client | Before email |

## Docs updated

- `07-decisions/decision-log.md` (`D-162`)
- `01-discovery/open-questions.md` (domain note)
- `06-project/client-dependencies.md` (`C-02`)
- `06-project/infrastructure-status.md`
- `04-engineering/deployment.md`; `04-engineering/stack-and-services.md`
- `client/next-steps.md`; `client/technology-overview.md`
