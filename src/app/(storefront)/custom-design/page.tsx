import { ComingSoon } from "@/components/common/coming-soon";

export const metadata = {
  title: "Custom Design",
  robots: { index: false, follow: true },
};

export default function CustomDesignPage() {
  return (
    <ComingSoon
      title="Custom design, made personal"
      description="Share an occasion, a reference, and a budget — we'll help you create a piece that is entirely yours."
      note="The bespoke request form and admin inbox arrive in Phase 5. Until then, please use the contact page."
    />
  );
}
