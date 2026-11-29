# Technology Overview

A plain-language summary of what powers the Onusri website, the services we use, and what you need
to set up. No technical knowledge required.

---

## 1. What the website is built with

- **Next.js + TypeScript** — a modern, widely-used framework for fast, search-friendly websites.
- **Tailwind CSS** — keeps the design consistent and responsive on every screen.
- **PostgreSQL** — a reliable database for products, orders, and customers.
- **Hosted on Vercel**, with the database on **Neon** and images on **ImageKit**.

**Why this stack:** it is fast on mobile, strong for Google search, secure, and easy to grow or hand
over. It is one codebase (not a patchwork), and **you own it** — there is no proprietary lock-in.

## 2. Services we integrate

| Service | What it does | What you need to do | Typical cost |
|---|---|---|---|
| **Razorpay** | Online payments — UPI, cards, netbanking, refunds | Create an account, complete KYC, grant access | ~2% per transaction |
| **Shiprocket** | Shipping and tracking | Create an account; pan-India pickup | Per shipment |
| **MSG91** | OTP login and SMS updates | Create an account; complete DLT registration | Per SMS |
| **Zoho Mail** | Business inbox (`support@` / `orders@`) you can read and reply to | Create on your domain | Free/low |
| **ZeptoMail** | Automated order/account emails | Verify your domain (we guide you) | Pay-as-you-go |
| **ImageKit** | Stores and delivers product images fast | None — we set it up | Low monthly |
| **Google Analytics** | Understand traffic and sales funnel | Provide Google account access | Free |
| **Sentry** | Error alerts + one uptime monitor (free, email-only) | Own the account, grant access | Free |
| **Vercel** | Hosting and global delivery | Own the account, grant access | ~₹1,700/month |
| **Neon** | Managed database | Own the account, grant access | Usage-based |
| **Firebase (Cloud Messaging)** | Browser notifications (v1.1) | Create a free project and grant access when we start v1.1 | Free |
| **WordPress.com** | Your domain (`onusri.in`) | Bought in your own account; share DNS access | Per renewal |

## 3. What you own

- **All production accounts and billing** are in your name — Razorpay, Shiprocket, MSG91, ZeptoMail,
  ImageKit, Google, Vercel, Neon, and Sentry, and your domain (`onusri.in`, bought at WordPress.com).
- We receive **limited access** only to build and support the site.
- At handover, access is revoked and keys are rotated. **The code and accounts are yours.**

## 4. What we need from you

- Create the accounts above and complete **Razorpay KYC** (start early — it takes a few days).
- **onusri.in** is purchased at WordPress.com (your account); share DNS access so we can connect it — Vercel cannot sell `.in`
  domains.
- Provide **GSTIN** and **GST rates** for your product categories (your CA can advise).
- Deliver the **brand kit** and **product photos** (see `content-checklist.md`).

## 5. Security & privacy

- **Card details never touch our servers** — Razorpay handles payments securely.
- Customers sign in with a **one-time code or an optional password**. Passwords are stored only as strong hashes, never in plain text, and repeated failures lock the account briefly.
- All traffic is **encrypted (HTTPS)**; secrets are never stored in the code.
- **Fonts and assets are self-hosted** — no third-party font tracking or external CDN dependency.
- We collect only the data needed to fulfil orders, and provide a privacy policy.
- Browser notifications (v1.1) use a **Firebase** project you own (free); we set it up with your access.
- Access is limited by role, and every settings change is logged.

## 6. Approximate running costs

| Item | Typical |
|---|---|
| Hosting (Vercel) | ~₹1,700/month |
| Database (Neon) | ~₹0–2,000/month |
| Images (ImageKit) | ~₹0–2,000/month |
| Email (ZeptoMail) | ~₹0–1,500/month |
| SMS/OTP (MSG91) | Per message |
| Domain | ~₹1,100/year |
| Browser notifications (Firebase) | Free (Spark) |
| Payments (Razorpay) | ~2% per transaction |

Full detail is in the `proposal.md` and `scope-of-work.md`.

## 7. No lock-in

Because the site is a standard Next.js application with a standard PostgreSQL database, any competent
developer can pick it up later. You are not dependent on a proprietary platform.

---

**Questions?** Ask any time — we'll explain in plain terms and keep the documentation updated.
