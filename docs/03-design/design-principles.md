# Design Principles

**Status:** DRAFT
**Last updated:** 2026-11-20

Short, opinionated rules that resolve design debates fast. Tie-breakers when "it looks better"
conflicts with usability.

---

1. **Trust is the feature.**
   High-value purchases need proof: real photos, explicit prices, GST/shipping clarity, visible
   contact, easy returns, tracking. If a design choice adds doubt, it loses.

2. **Mobile is the product.**
   Design at 360px first. If it doesn't work one-handed on a mid-range Android over 4G, it isn't done.

3. **Show the price, all of it.**
   No surprise costs at checkout. GST and shipping estimates appear before the payment step.

4. **Clarity beats decoration.**
   Whitespace and clear hierarchy over ornament. Gold accents earn their place; they don't fill it.

5. **Let the product be the hero.**
   Photography and product detail lead. Chrome (nav, badges) stays quiet unless it conveys state.

6. **Every state is designed.**
   Empty, loading, error, sold-out, offline — not just the happy path.

7. **Reduce steps to purchase.**
   Guest checkout, saved addresses, minimal required fields, sticky CTA on mobile PDP.

8. **Content is commerce.**
   Lookbook, blog, and custom-design are designed as destinations, not admin leftovers.

9. **Accessible by default.**
   AA contrast, keyboard support, and reduced-motion are baseline, not enhancements.

10. **Owner-operable.**
    Admin screens are simple, forgiving, and show consequences ("this will publish the product").

---

## Anti-patterns to reject

- Carousels that hide key content behind auto-advance
- Low-contrast "elegant" grey text
- Icons without labels for primary actions
- Modals on load / newsletter popups blocking the first impression
- Infinite scroll without a findable footer/back-to-top
- Fake urgency ("only 1 left!") unless it reflects real stock
