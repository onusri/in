import { ComingSoon } from "@/components/common/coming-soon";

export const metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <ComingSoon
      title="Terms & conditions"
      description="The terms that apply to purchases from Onusri."
      note="The terms are drafted in Phase 6 and approved by the client with legal/CA review."
    />
  );
}
