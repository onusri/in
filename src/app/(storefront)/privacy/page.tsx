import type { Metadata } from "next";

import { PolicyPage, PolicySection } from "@/components/common/policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Onusri collects, uses, and protects your data when you browse, order, or contact us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Privacy policy"
      updated="22 November 2026"
      intro="ONUSRI Axomiya Gohona collects only the information we need to take your order, deliver it, and support you afterwards. This policy explains what we hold and how we use it."
    >
      <PolicySection title="What we collect">
        <ul className="list-disc space-y-1 pl-5">
          <li>Name, phone number, email address, and delivery address.</li>
          <li>Order details, including the pieces, sizes, and amounts.</li>
          <li>OTP verification status for sign-in and Cash on Delivery.</li>
          <li>
            Email address, if you subscribe to our newsletter, with the time you gave consent.
          </li>
          <li>Payment status from our payment provider; we do not store card data.</li>
          <li>Messages you send us by phone, WhatsApp, or Facebook.</li>
        </ul>
      </PolicySection>

      <PolicySection title="How we use it">
        <p>
          We use your information to fulfil orders, verify COD requests, arrange delivery, answer
          questions, prevent fraud, and keep required business records. If you subscribe, we use
          your email to send occasional Onusri updates. We do not sell your data.
        </p>
      </PolicySection>

      <PolicySection title="Payments">
        <p>
          Online payments are processed by Razorpay on their hosted checkout. Card and UPI details
          are entered with Razorpay, not on Onusri servers. Cash on Delivery orders are verified by
          OTP and paid at delivery.
        </p>
      </PolicySection>

      <PolicySection title="Who we share it with">
        <p>
          We share only what is needed with our payment provider, delivery partner, SMS/email
          providers, and hosting/database providers. We may also share information where required by
          law.
        </p>
      </PolicySection>

      <PolicySection title="Cookies">
        <p>
          We use cookies for your cart, sign-in session, and security. Analytics cookies are used
          only when analytics is enabled. You can clear cookies in your browser, but your cart and
          sign-in may reset.
        </p>
      </PolicySection>

      <PolicySection title="Retention and your choices">
        <p>
          Order records are kept as long as required for tax, accounting, and customer support. You
          can ask us to correct your details or stop marketing messages at any time. Every
          newsletter email includes an unsubscribe link, or you can call or message us.
        </p>
      </PolicySection>

      <PolicySection title="Contact">
        <p>
          For a privacy request, contact us through the{" "}
          <a href="/contact" className="text-accent underline">
            contact page
          </a>
          . We do not publish a public email address.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
