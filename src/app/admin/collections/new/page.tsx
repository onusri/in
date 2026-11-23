import { requireAdmin } from "@/features/admin/auth";
import { CollectionForm } from "@/features/admin/components/collection-form";

export default async function NewCollectionPage() {
  await requireAdmin();

  return <CollectionForm />;
}
