import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/admin/auth";
import {
  getAdminCategoryOptions,
  getAdminCollectionOptions,
  getAdminProductEditorData,
} from "@/features/admin/products-queries";
import { ProductForm } from "@/features/admin/components/product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;

  const [product, categories, collections] = await Promise.all([
    getAdminProductEditorData(id),
    getAdminCategoryOptions(),
    getAdminCollectionOptions(),
  ]);

  if (!product) notFound();

  return <ProductForm initial={product} categories={categories} collections={collections} />;
}
