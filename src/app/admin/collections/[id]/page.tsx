import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/admin/auth";
import { getAdminCollectionEditorData } from "@/features/admin/collections-queries";
import { CollectionForm } from "@/features/admin/components/collection-form";

export default async function EditCollectionPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const collection = await getAdminCollectionEditorData(id);

  if (!collection) notFound();

  return <CollectionForm initial={collection} />;
}
