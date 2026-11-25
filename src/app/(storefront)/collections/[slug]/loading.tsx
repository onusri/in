import { CatalogLoadingSkeleton } from "@/features/catalog/components/shop/catalog-loading-skeleton";

export default function CollectionLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <CatalogLoadingSkeleton />
    </div>
  );
}
