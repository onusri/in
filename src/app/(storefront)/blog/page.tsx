import { ComingSoon } from "@/components/common/coming-soon";

export const metadata = {
  title: "Journal",
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  return (
    <ComingSoon
      title="The Onusri journal"
      description="Styling notes, care guides, and stories from the workshop."
      note="Articles and the blog CMS arrive in Phase 5."
    />
  );
}
