import { requireAdmin } from "@/features/admin/auth";
import { SizeGuideForm } from "@/features/admin/components/size-guide-form";
import { getSizeGuideCategoryOptions } from "@/features/admin/size-guides-queries";

export default async function NewSizeGuidePage() {
  await requireAdmin();
  const categories = await getSizeGuideCategoryOptions();

  return <SizeGuideForm categories={categories} />;
}
