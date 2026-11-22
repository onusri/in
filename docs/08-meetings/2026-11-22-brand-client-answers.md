# Meeting Notes — 2026-11-22 — Brand Questionnaire Answers

- **Date:** 2026-11-22
- **Type:** Client brand Q&A (async; bridge person answered on the client’s behalf)
- **Attendees:** Bridge person (client answers), Developer (agent)
- **Related:** `D-084`–`D-088`; `Q-016`/`Q-017`; `client/brand-questionnaire.md`

---

## Purpose

Resolve the brand, catalogue, shipping, contact, and photography questions so the client
questionnaire has no pending items. The first draft used Onusri’s public profiles; this session
confirmed the details with the client.

## Confirmed answers

### Brand & voice
- Website name: **ONUSRI** (short name only).
- Identity: traditional Assamese jewellery (**Axomiya gohona**) in Duliajan, Assam, with
  **Mekhela Sador** as the outfit line.
- Tagline: “Traditional Assamese jewellery, handcrafted in Duliajan.”
- Three words: Handcrafted · Assamese · Bridal.
- Voice: Elegant & refined.
- Audience: bridal customers in Assam and the Northeast.
- Pricing: premium bridal, led by Kesaxun.
- Logo/colours/type: follow the current brand kit; no recolouring.
- Language: English only.

### Catalogue
- **Jewellery + Mekhela Sador/bridal outfits.** No sarees, lehengas, kurta sets, or dupattas.
- Product types: necklaces (incl. Golpota), earrings & earcuffs, bridal sets (Kesaxun, Dhulbiri,
  copper), bangles & bracelets, rings, Mekhela Sador, bridal outfits.
- Launch collections: Bridal, Festive, New arrivals, Kesaxun, Dhulbiri, Golpota, Silver/earcuffs,
  Copper bridal sets.
- Structure: product types as the main menu + collections.
- Launch size: 30–60 products.
- Price bands: under ₹10k, ₹10k–25k, ₹25k–50k, ₹50k+.
- Custom orders: yes — website form + phone/Facebook.

### Shipping & promotion
- Shipping: **Assam + Northeast only** at launch.
- Wedding offer: **10% off selected bridal pieces** through **27 November 2026**, shown in the
  announcement bar and a homepage banner.

### Contact & media
- Publish both phones: **6002169326 / 7896779889**.
- WhatsApp: **6002169326**.
- Address: **Gogoi Market, Duliajan, Assam**; Google Maps search link.
- Hours: **Monday–Saturday, 10:00–19:00; closed Sunday**.
- No business email — use the website contact form or Facebook.
- Facebook only; no Instagram link on the site.
- Photography: none ready; use placeholders. Plan for on-model Mekhela Sador, macro detail,
  flat-lay bridal sets; client will share references.

## Decisions

| ID | Decision |
|---|---|
| `D-084` | Brand identity & voice confirmed (ONUSRI short name, tagline, three words, elegant/refined, bridal Assam/Northeast audience, premium Kesaxun-led, current brand kit, English only) |
| `D-085` | Catalogue & taxonomy: Assamese jewellery + Mekhela Sador/bridal outfits; new product types/collections; 30–60 SKUs; product-type + collection structure; price bands; custom orders |
| `D-086` | Shipping scope: Assam + Northeast only at launch (supersedes pan-India shipping) |
| `D-087` | Wedding promotion: 10% off selected bridal pieces through 27 Nov 2026; announcement bar + homepage banner |
| `D-088` | Public contact & media: phones, address, WhatsApp, hours, Facebook only, no email, map link, photography placeholders |

## Implementation handoff

**Feature/data session (not this UI session):**
- Replace the outdated taxonomy/seed data/nav labels: Sarees, Lehengas, Kurta Sets, Dupattas →
  Mekhela Sador / Bridal outfits; add Kesaxun, Dhulbiri, Golpota, silver earcuffs, copper bridal
  sets as collections/types.
- Update price-band filters to the confirmed bands.
- Restrict pincode serviceability to Assam + Northeast; update shipping copy and Shiprocket zone
  expectations.
- Apply 10% off selected bridal prices for the promotion window; make the offer dates
  admin-editable.
- Add the contact details to the Contact page/footer/structured data; no email field.
- Add the promo announcement + homepage banner data/config.

**UI session (when requested):**
- Promo announcement bar + homepage banner design.
- Contact page and footer presentation.
- Continue placeholders until photography arrives.

**Client follow-ups (content, not brand decisions):**
- Photography references and final photos.
- Size charts for Mekhela Sador.
- SKU-level product data.
- Exact Google Maps place link (search link can be used meanwhile).
- Pincode/serviceability list for Assam + Northeast.
- GST/HSN table.

## Verification

- `client/brand-questionnaire.md` reflects the confirmed answers.
- `Q-016`/`Q-017` marked ANSWERED; decisions logged.
- No brand questions remain open; the remaining items are content/ops deliverables.
