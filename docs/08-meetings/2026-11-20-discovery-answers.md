# Meeting Notes — 2026-11-20 — Discovery Answers (Round 1)

- **Date:** 2026-11-20
- **Type:** Discovery Q&A (round 1)
- **Attendees:** Bridge person (as client), Developer (agent)
- **Related:** `D-016`…`D-021`; `docs/01-discovery/open-questions.md`

---

## Purpose

Resolve the blocking and architecture-shaping questions from discovery. The bridge person answered
on the client's behalf; each answer is logged as a decision.

## Answers → decisions

| Question | Answer | Decision |
|---|---|---|
| Q-001 Taxonomy & launch size | Two types — Jewellery + Outfits; 4–6 collections; 30–60 SKUs | `D-016` |
| Q-002 Markets | India only, INR | `D-020` |
| Q-003 GST & pricing | Tax-inclusive, per-category rates from CA | `D-017` |
| Q-004 Shipping & COD | Standard preset: free > ₹1,999 / ₹99 below; COD ₹49 fee, cap ₹10,000 | `D-018` |
| Q-005 Language | English only | `D-021` |
| Q-006 Brand assets | Mostly ready within ~2 weeks | `D-019` |

## Impact

- The previous **blocking decision set is cleared**. Remaining blockers are **content/data
  deliveries**, not design choices: GST/HSN rate table (C-13), SKU data (C-08), photography (C-09),
  size charts (C-10), brand kit (C-18).
- Architecture simplifies: single currency (INR) and English-only for v1 — no i18n/multi-currency work.
- Checkout can use config-driven tax and shipping defaults once the CA rate table arrives.

## Action items

| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Provide GST rate + HSN table per category | Client (CA) | Before M3 |
| 2 | Provide SKU data, photos, size charts | Client | Before M2 |
| 3 | Deliver brand kit | Client | ~2 weeks |
| 4 | Bake taxonomy into data model; add shipping/COD/tax config defaults | Developer | Phase 1 |
| 5 | Update requirements/doc status to reflect resolutions | Developer | Done |

## Next

Round 2 questions: Q-008 (domain/migration), Q-009 (returns), Q-010 (COD fraud), Q-011 (courier),
Q-012 (OTP), Q-013 (made-to-order), Q-015 (legal copy).
