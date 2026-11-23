# Client Dependencies

**Status:** OPEN — items must be supplied to hit the timeline
**Last updated:** 2026-11-23

Everything here is the **client's responsibility**. Each item unblocks a specific part of the build.
Items marked **[BLOCKING]** stop progress or launch.

> Live provisioning status: [`infrastructure-status.md`](infrastructure-status.md).

---

## Accounts & access

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-01 | Razorpay account, KYC complete, live keys, settlement account | Before M3 (start at M0) | Yes |
| C-02 | Domain — **none yet** (`D-022`): choose/register a domain, then DNS control; developer assists. Needed for final canonical/sitemap URLs | Before M6 | Yes |
| C-03 | Account ownership — **decided**: client owns Vercel/Neon/ImageKit/ZeptoMail/Razorpay/SMS; developer has delegated access (`D-015`) | M1 | No |
| C-04 | GSTIN + registered business details for invoices | M3 | Yes |
| C-05 | **MSG91** account + DLT registration (`D-026`) | M1 | **Yes — production COD OTP** (dev OTP works locally) |
| C-06 | Email domain DNS (SPF/DKIM/DMARC) for transactional mail | M1 | No |
| C-21 | **Zoho Mail** mailbox (support@/orders@) + **ZeptoMail** account (`D-036`) | M1 | No |

## Catalogue & content

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-07 | Product taxonomy — **decided** (`D-085`, refined by `D-103`): **Assamese jewellery only**; no Mekhela Sador/outfits; 30–60 SKUs; product types + 8 collections; SKU-level data still needed (C-08) | M1 | No |
| C-08 | Product data for launch: names, descriptions, variants (size/metal/length/stone), prices, stock, HSN, lead time for made-to-order (`D-027`) - sample Assamese catalogue seeded (`D-089`); final data still needed | M2 | Yes |
| C-09 | Product photography (hero, angles, macro, on-model/flat-lay) per brand spec - client editorial hero supplied; product photography still needed (`D-088`/`D-089`); placeholders meanwhile | M2 | Yes |
| C-10 | Jewellery size/length specs (necklace length, bangle/ring sizes, adjustable notes); no outfit size charts (`D-103`) | M2 | Yes |
| C-11 | Blog/lookbook starter content (or approve drafted) | M5 | No |
| C-12 | Care instructions, materials/authenticity copy | M5 | No |

## Commerce rules

| # | Item | Needed by | Blocking |
|---|---|---|---|
| C-13 | GST rate + HSN table per category (CA-provided; approach fixed `D-017`) | M3 | Yes |
| C-14 | Shipping — **decided** (`D-086`): **Assam + Northeast only** at launch; Shiprocket (`D-025`); pincode/state list needed | M3 | Yes |
| C-15 | COD — **decided** (`D-024`): OTP + ₹10,000 cap + prepay above cap; Assam/Northeast pincode list to confirm (`D-086`) | M3 | No |
| C-16 | Returns — **decided** (`D-023`): 7-day returns, size exchange, bespoke non-returnable, customer pays unless defective | M3 | No |
| C-17 | **Shiprocket** account + COD remittance setup (`D-025`) | M3 | Yes |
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
