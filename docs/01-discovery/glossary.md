# Glossary (Plain Language)

**Status:** LIVING
**Last updated:** 2026-11-20

Beginner-friendly definitions for terms used on this project.

## Website vs web application

- **Website:** pages you open in a browser.
- **Web application:** a website with interactive features (login, cart, checkout, admin).
- **An e-commerce store is both.** Onusri is a **website + web application** (one full-stack app),
  **not** a native mobile or desktop app. It is mobile-first and responsive.

## Direct-to-consumer (D2C)

- Selling **directly** to customers from your own site, not through a marketplace.
- Onusri is a D2C store.

## Frontend / backend / full-stack

- **Frontend:** what users see (pages, buttons, forms).
- **Backend:** server logic, database, payments, emails.
- **Full-stack:** one codebase serving both — our approach (`D-008`, `ADR-0001`).

## Storefront vs admin

- **Storefront:** the public shopping website for customers.
- **Admin panel:** the private dashboard for the business (products, orders, settings).

## Responsive / mobile-first

- Designed for phones first, then tablets and desktop, using the same site.

## Native app vs PWA

- **Native app:** installed from the App Store / Play Store (not in v1).
- **PWA (Progressive Web App):** a website that can be "installed" to a phone home screen. Optional later.

## API

- A defined way for systems to talk to each other. Example: Razorpay's API processes payments.

## Database / hosting / deployment

- **Database:** where data lives (PostgreSQL).
- **Hosting:** where the site runs (Vercel by default, portable).
- **Deployment:** publishing the site to the internet.

## Account ownership

- All production accounts and billing are owned by the client (`D-015`); the developer has limited access.
