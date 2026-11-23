import type { Metadata } from "next";

import { PolicyPage, PolicySection } from "@/components/common/policy-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you buy from Onusri, including pricing, GST, orders, delivery, returns, and bespoke commissions.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Terms"
      title="Terms & conditions"
      updated="22 November 2026"
      intro="These terms apply when you use the ONUSRI Axomiya Gohona website or place an order with us. By ordering, you accept them."
    >
      <PolicySection title="Our pieces">
        <p>
          ONUSRI Axomiya Gohona designs with Assamese karigars. Small variations in finish, stone
          placement, and colour are part of the making and are not defects. Product pages describe
          the materials and finish as accurately as we can.
        </p>
      </PolicySection>

      <PolicySection title="Pricing and GST">
        <p>
          Prices are in Indian rupees and include GST. Shipping and COD fees, where applicable, are
          shown at checkout before you place the order. We may correct a pricing error before
          dispatch and will refund any amount already paid.
        </p>
      </PolicySection>

      <PolicySection title="Orders and payment">
        <p>
          An order is accepted when we confirm it. We may cancel an order if a piece is unavailable,
          the delivery address is not serviceable, or we suspect fraud. If we cancel, we will refund
          any amount paid.
        </p>
        <p>
          Cash on Delivery is available up to the published cap and requires OTP verification.
          Online payments are processed by Razorpay.
        </p>
      </PolicySection>

      <PolicySection title="Delivery">
        <p>
          At launch, we deliver across Assam and the Northeast. Ready-to-ship pieces dispatch in 3-5
          business days. Made-to-order pieces ship after the lead time shown on the product page.
        </p>
      </PolicySection>

      <PolicySection title="Returns and exchanges">
        <p>
          Unworn ready-to-ship pieces can be returned within 7 days of delivery. Size exchanges are
          available. Custom and bespoke pieces are non-returnable. See the{" "}
          <a href="/shipping-returns" className="text-accent underline">
            shipping and returns policy
          </a>{" "}
          for the process.
        </p>
      </PolicySection>

      <PolicySection title="Bespoke commissions">
        <p>
          For custom pieces, design, price, and timeline are confirmed in writing before work
          begins. A bespoke commission is made for you and is non-returnable.
        </p>
      </PolicySection>

      <PolicySection title="Intellectual property">
        <p>
          The ONUSRI Axomiya Gohona name, wordmark, photography, designs, and site content belong to
          ONUSRI Axomiya Gohona. You may not copy or use them for commercial purposes without
          permission.
        </p>
      </PolicySection>

      <PolicySection title="Liability and law">
        <p>
          We are responsible for the safe delivery of your order and for meeting these terms. We are
          not liable for indirect losses. These terms are governed by Indian law, with jurisdiction
          in Assam.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
