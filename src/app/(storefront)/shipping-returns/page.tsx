import type { Metadata } from "next";

import { PolicyPage, PolicySection } from "@/components/common/policy-page";
import { formatInr } from "@/lib/money";
import { getSetting } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Onusri delivers across Assam and the Northeast. Shipping rates, COD, made-to-order timelines, and the 7-day returns and exchange policy.",
  alternates: { canonical: "/shipping-returns" },
};

export default async function ShippingReturnsPage() {
  const [freeAbovePaise, flatPaise, codCapPaise] = await Promise.all([
    getSetting("commerce.freeShippingThresholdPaise"),
    getSetting("commerce.flatShippingPaise"),
    getSetting("cod.capPaise"),
  ]);

  return (
    <PolicyPage
      eyebrow="Shipping & returns"
      title="Delivery, COD, and returns"
      updated="22 November 2026"
      intro="Delivery across Assam and the Northeast at launch. Every order is packed in Duliajan, Assam."
    >
      <PolicySection title="Where we deliver">
        <p>
          At launch, we deliver across Assam and the Northeast. Enter your pincode at checkout to
          confirm serviceability. We do not ship internationally in v1.
        </p>
      </PolicySection>

      <PolicySection title="Shipping and COD fees">
        <ul className="list-disc space-y-1 pl-5">
          <li>Free shipping on orders above {formatInr(freeAbovePaise)}.</li>
          <li>{formatInr(flatPaise)} flat shipping below that threshold.</li>
          <li>A COD fee applies to Cash on Delivery orders and is shown at checkout.</li>
          <li>
            Cash on Delivery is available up to {formatInr(codCapPaise)} and requires OTP
            verification.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="Timelines">
        <p>
          Ready-to-ship pieces dispatch within 3-5 business days. Made-to-order pieces ship after
          the lead time shown on the product page. Delivery time after dispatch depends on your
          location.
        </p>
      </PolicySection>

      <PolicySection title="Returns and exchanges">
        <p>
          Unworn ready-to-ship pieces can be returned within 7 days of delivery. Size exchanges are
          available. The piece must be unused, with tags and packaging intact. Custom and bespoke
          pieces are non-returnable.
        </p>
        <p>
          To start a return or exchange, call or WhatsApp us with your order number. We will confirm
          the return address and next steps. Return shipping is paid by the customer unless the item
          is defective or incorrect.
        </p>
      </PolicySection>

      <PolicySection title="Damaged or wrong item">
        <p>
          If your order arrives damaged or incorrect, contact us within 48 hours with photos. We
          will arrange a replacement or refund.
        </p>
      </PolicySection>

      <PolicySection title="Refunds">
        <p>
          Refunds are issued to the original payment method after inspection. COD refunds are made
          by bank transfer or UPI. Please allow 5-7 business days after approval.
        </p>
      </PolicySection>

      <PolicySection title="Colour note">
        <p>Screen colours may vary slightly from the actual product.</p>
      </PolicySection>
    </PolicyPage>
  );
}
