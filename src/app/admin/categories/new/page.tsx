import { requireAdmin } from "@/features/admin/auth";
import { CategoryForm } from "@/features/admin/components/category-form";

export default async function NewCategoryPage() {
  await requireAdmin();

  return <CategoryForm />;
}
