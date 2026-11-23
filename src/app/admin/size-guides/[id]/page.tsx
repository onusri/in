import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/admin/auth";
import { SizeGuideForm } from "@/features/admin/components/size-guide-form";
import {
  getAdminSizeGuideEditorData,
  getSizeGuideCategoryOptions,
} from "@/features/admin/size-guides-queries";

export default async function EditSizeGuidePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const [guide, categories] = await Promise.all([
    getAdminSizeGuideEditorData(id),
    getSizeGuideCategoryOptions(),
  ]);

  if (!guide) notFound();

  return <SizeGuideForm initial={guide} categories={categories} />;
}
