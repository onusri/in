import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ChapterLabel } from "@/components/common/chapter-label";
import { brand } from "@/lib/brand";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shipping, Payment & Returns FAQ",
  description:
    "Answers on Onusri delivery across India, online payment, made-to-order timelines, returns, sizing, and jewellery care.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "Where do you deliver?",
    answer: "Across India. Enter your pincode at checkout to confirm serviceability.",
  },
  {
    question: "How can I pay?",
    answer:
      "Online payment by UPI, cards, or netbanking through Razorpay. Checkout is paused while we finish enabling online payments.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Ready-to-ship pieces dispatch in 3-5 business days. Made-to-order pieces show their lead time on the product page.",
  },
  {
    question: "Can I return or exchange?",
    answer:
      "Unworn ready-to-ship pieces can be returned within 7 days. Size exchanges are available. Custom and bespoke pieces are non-returnable.",
  },
  {
    id: "sizing",
    question: "How do I choose a size?",
    answer:
      "Use the size or length guide on the product page. For bangles and rings, check the size chart; if you are between sizes, call or WhatsApp us before ordering.",
  },
  {
    question: "What materials do you use?",
    answer:
      "Each product page lists the materials and finish. We use gold-tone and silver-tone finishes, Kundan-style stones, and pearls.",
  },
  {
    question: "How should I care for my piece?",
    answer:
      "Store it in the pouch provided, away from moisture and perfume. Wipe with a soft cloth after wearing. Remove before bathing or sleeping.",
  },
  {
    question: "Can I order a custom piece?",
    answer:
      "Yes. Start on WhatsApp or call us. We confirm design, price, and timeline in writing before work begins.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-3">
        <ChapterLabel label="FAQ" />
        <h1 className="font-display text-h1 text-ink">Questions, answered.</h1>
        <p className="text-muted">
          Delivery, payment, sizing, returns, and care. If your question is not here, call or
          WhatsApp us.
        </p>
      </div>

      <div className="mt-6 divide-y divide-border border-y border-border">
        {faqs.map((faq) => (
          <details key={faq.question} id={faq.id} className="group scroll-mt-28 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink marker:content-none">
              {faq.question}
              <span className="text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Still need help?</p>
          <p className="mt-2 text-ink">
            Call {brand.phones[0].label} or {brand.phones[1].label}, Monday-Saturday, 10:00-19:00.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
          <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "sm" })}>
            Contact
          </Link>
          <a
            href={brand.whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
