import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/admin/auth";
import { getAdminCategoryEditorData } from "@/features/admin/categories-queries";
import { CategoryForm } from "@/features/admin/components/category-form";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const category = await getAdminCategoryEditorData(id);

  if (!category) notFound();

  return <CategoryForm initial={category} />;
}
