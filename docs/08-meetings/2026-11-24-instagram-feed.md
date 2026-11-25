# Meeting Notes — 2026-11-24 — Instagram Feed

- **Date:** 2026-11-24
- **Type:** Discussion (possible scope, no build decision)
- **Attendees:** Bridge person, Developer (agent)
- **Related:** `D-088`; `Q-017`; `Q-019`; Lookbook (`FR-CNT-02`)

---

## Question

Can the site integrate an official Instagram feed — possibly on a dedicated page — or is that a bad idea?

## Findings

- **The client has no Instagram.** `D-088` confirms "Facebook only (no Instagram)"; the site
  intentionally has no Instagram link. Any feed work is blocked until an account exists.
- **The old easy API is gone.** Instagram Basic Display API was retired on **4 December 2024**.
  Reading an account's media now requires an Instagram **professional** (Business/Creator) account
  and a Meta app using Instagram API with Instagram Login (Standard Access is enough when the app
  only serves the client's own account).
- **Ongoing maintenance:** server-side long-lived token (60 days) that must be refreshed; media
  fetched server-side and cached; graceful fallback if the token expires or Meta changes rules.
- **Third-party "feed widgets" and scrapers** violate Meta's terms or break silently — rejected.
- **Privacy/consent:** official embeds and client-side Meta scripts set cookies/trackers; needs
  consent treatment, a privacy-policy update, and a performance budget. Server-cached images avoid
  most of this but not the API/token work.
- **SEO/content:** a page mirroring Instagram adds little unique text and duplicates social content;
  the site already has a Lookbook (`FR-CNT-02`) for curated editorial imagery.
- **Rights:** reposting customer/UGC images needs permission; embed-of-own-posts is fine.

## Options

| Option | Verdict |
|---|---|
| Defer until the client has an Instagram account; link to it and add curated images to the Lookbook | **Recommended** |
| Dedicated page with a few manually embedded posts (official embed, lazy-loaded, consent-gated) | Acceptable later; still manual curation |
| Full auto-synced feed via official Graph API (server cache, token refresh, feature flag) | Post-launch only; real maintenance cost |
| Third-party feed widget/scraper | Rejected — terms, privacy, reliability |

## Recommendation

Do not build an Instagram feed for v1. Revisit when the client opens a **professional** Instagram
account; start with a link + curated Lookbook content, then consider the official API feed as a
post-launch enhancement. Never use unofficial widgets.

## Open question

`Q-019` — does the client plan an Instagram account, who owns it, and is a social feed wanted? No
build decision until answered.

## Docs updated

- `01-discovery/open-questions.md` (`Q-019`)
- This note. No decision logged; v1 scope is unchanged.
