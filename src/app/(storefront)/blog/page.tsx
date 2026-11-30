import { ComingSoon } from "@/components/common/coming-soon";

export const revalidate = 60;

export const metadata = {
  title: "Journal",
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  return (
    <ComingSoon
      title="The Onusri journal"
      description="Notes on Axomiya gohona, styling, and care from Duliajan, Assam."
      note="The first stories arrive with the client's photography."
    />
  );
}
