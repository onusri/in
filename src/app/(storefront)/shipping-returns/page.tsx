import { ComingSoon } from "@/components/common/coming-soon";

export const metadata = {
  title: "Shipping & Returns",
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingReturnsPage() {
  return (
    <ComingSoon
      title="Shipping & returns"
      description="Delivery timelines, COD availability, and our 7-day returns and exchange policy."
      note="The final policy content is published in Phase 6 once the client approves the details."
    />
  );
}
