import { CatalogLoadingSkeleton } from "@/features/catalog/components/shop/catalog-loading-skeleton";

export default function WishlistLoading() {
  return <CatalogLoadingSkeleton cards={4} withBreadcrumb={false} gridClassName="sm:grid-cols-2 lg:grid-cols-2" />;
}
