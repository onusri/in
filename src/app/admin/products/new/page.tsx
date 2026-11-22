import { requireAdmin } from "@/features/admin/auth";
import {
  getAdminCategoryOptions,
  getAdminCollectionOptions,
} from "@/features/admin/products-queries";
import { ProductForm } from "@/features/admin/components/product-form";

export default async function NewProductPage() {
  await requireAdmin();
  const [categories, collections] = await Promise.all([
    getAdminCategoryOptions(),
    getAdminCollectionOptions(),
  ]);

  return <ProductForm categories={categories} collections={collections} />;
}
