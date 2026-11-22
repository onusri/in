import { ComingSoon } from "@/components/common/coming-soon";

export const metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <ComingSoon
      title="Privacy policy"
      description="How Onusri collects, uses, and protects your data."
      note="The privacy policy is drafted in Phase 6 and approved by the client with legal/CA review."
    />
  );
}
