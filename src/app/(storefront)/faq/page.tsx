import { ComingSoon } from "@/components/common/coming-soon";

export const metadata = {
  title: "FAQ",
  robots: { index: false, follow: true },
};

export default function FaqPage() {
  return (
    <ComingSoon
      title="Frequently asked questions"
      description="Answers on sizing, delivery, COD, returns, and care."
      note="The FAQ content will be published with the client-approved policies in Phase 6."
    />
  );
}
