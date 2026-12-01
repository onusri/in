# Client Dependencies

**Status:** OPEN — items must be supplied to hit the timeline
**Last updated:** 2026-11-30

Everything here is the **client's responsibility**. Each item unblocks a specific part of the build.
Items marked **[BLOCKING]** stop progress or launch.

> Live provisioning status: [`infrastructure-status.md`](infrastructure-status.md).

---

## Accounts & access

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-01 | Razorpay account, KYC complete, live keys, settlement account | Before M3 (start at M0) | Yes |
| C-02 | Domain — **fixed: `onusri.in`**, **purchased at WordPress.com** in the client's own account (`D-162b`, supersedes GoDaddy plan in `D-130`). Client keeps the invoice/receipt, then grants DNS access; developer connects it to Vercel. Vercel cannot sell `.in`. Needed for final canonical/sitemap URLs | Before M6 | Yes |
| C-03 | Account ownership — **decided**: client owns Vercel/Neon/ImageKit/ZeptoMail/Razorpay/SMS; developer has delegated access (`D-015`) | M1 | No |
| C-04 | GSTIN + registered business details for invoices | M3 | Yes |
| C-05 | **MSG91** account + DLT registration (`D-026`) | M1 | **Yes — auth OTP** (COD OTP removed, `D-109`) |
| C-06 | Email domain DNS (SPF/DKIM/DMARC) for transactional mail | M1 | No |
| C-21 | **Zoho Mail** mailbox (support@/orders@) + **ZeptoMail** account (`D-036`) | M1 | No |
| C-25 | **Firebase** project (client-owned, Spark/free) with web app + Web Push certificate/service account for FCM browser notifications (`D-143b`) | v1.1 | No |
| C-26 | **Monitoring** — client-owned **Sentry Free** account, private shared `ops@` email alias forwarding to owner + developer, on-call owner and access; email-only tier (`D-160`) | Before M6 | Yes — launch monitoring |
| C-27 | **GitHub Actions backup secret** — repository admin adds `NEON_DIRECT_URL` (client-owned Neon direct connection string) so the daily backup workflow can run (`D-169`). Repo secret only; never in code or docs | Before the backup schedule goes live | Yes — backups |

| C-28 | **Neon-Managed Vercel integration** — bridge/client installs from Neon Console → Integrations → Vercel (or Vercel Marketplace → Connectable Accounts → Neon): link Vercel project `in` to Neon project `winter-credit-53366442`, production branch `production`, enable auto-delete of obsolete branches, remove manual `DATABASE_URL`/`DIRECT_URL` from Preview+Production, set a Preview-only `AUTH_SECRET`, redeploy production. Preview builds fail closed until installed (`D-177`) | Before the next preview deploy | Yes - safe previews |
| C-29 | **Vercel deployment protection (recommended)** — restrict preview URLs; preview Neon branches clone production data (PII) (`D-177`) | Before sharing previews | No - strongly recommended |

## Catalogue & content

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-07 | Product taxonomy — **decided** (`D-085`, refined by `D-103`): **Assamese jewellery only**; no Mekhela Sador/outfits; 30–60 SKUs; product types + 8 collections; SKU-level data still needed (C-08) | M1 | No |
| C-08 | Product data for launch: names, descriptions, variants (size/metal/length/stone), prices, stock, HSN, lead time for made-to-order (`D-027`) - sample Assamese catalogue seeded (`D-089`); final data still needed | M2 | Yes |
| C-09 | Product photography (hero, angles, macro, on-model/flat-lay) per brand spec - client editorial hero supplied; product photography still needed (`D-088`/`D-089`); placeholders meanwhile | M2 | Yes |
| C-10 | Jewellery size/length specs (necklace length, bangle/ring sizes, adjustable notes); no outfit size charts (`D-103`) | M2 | Yes |
| C-11 | Blog/lookbook starter content (or approve drafted) | M5 | No |
| C-12 | Care instructions, materials/authenticity copy | M5 | No |
| C-36 | Genuine customer reviews with photo consent to replace the demo testimonials (`D-134`); review moderation stays deferred (`Q-014`, post-v1) | M5 | No |

## Support & compliance

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-23 | Support operations — grievance officer name/designation/contact, approve support policy/response targets, confirm support hours; legal review of the policy (`Q-018`) | Before M6 | Yes |
| C-24 | Support staffing — client staff nominated for training; owner creates their accounts via `/admin/staff` (`D-176`) | Before M6 | Yes |

## Commerce rules

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-13 | GST rate + HSN table per category (CA-provided; approach fixed `D-017`) | M3 | Yes |
| C-14 | Shipping — **decided** (`D-110`): **pan-India**; Shiprocket (`D-025`); standard rates; no regional pincode list | M3 | Yes |
| C-15 | COD — **DROPPED** (`D-109`): no COD, no cap/OTP; Razorpay-only checkout (paused until live) | — | No |
| C-16 | Returns — **decided** (`D-023`): 7-day returns, size exchange, bespoke non-returnable, customer pays unless defective | M3 | No |
| C-17 | **Shiprocket** account + pan-India pickup setup (`D-025`) | M3 | Yes |
| C-22 | Launch promotion — confirm the selected bridal pieces for the 10% off and any creative/reference for the banner (`D-087`); dates through 27 Nov 2026 | M2 | No |

## Brand & legal

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-18 | Brand kit — **mostly received**: colours, logo PNG/SVG, favicon, font identified (Cinzel Decorative, OFL); derived assets generated (`D-056`/`D-057`); **no-recolour rule confirmed** (`D-084`). Still need **SVG lockup/icon-only, designer original vector, photography** | M1 | Yes |
| C-19 | Legal pages — **developer drafts, client approves** (`D-028`); client supplies business details | M6 | No |
| C-20 | Business contact info — **confirmed** (`D-088`): phones 6002169326 / 7896779889, WhatsApp 6002169326, Gogoi Market, Duliajan, Assam, Mon–Sat 10:00–19:00, Facebook only, no public email; exact Google Maps place link optional | M2 | No |

---

## Assumptions if items are late

- Missing photography → use placeholders; **launch waits** on real assets.
- Missing tax table → build with config stubs and documented assumptions; checkout math is **not**
  considered final until confirmed.
- Missing brand assets → use provisional palette (`theme-instructions.md`); final styling waits.
- No domain → build/deploy on a preview host until the domain is registered.

All assumptions are recorded in `docs/07-decisions/decision-log.md`.
