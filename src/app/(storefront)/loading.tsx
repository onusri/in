import { Skeleton } from "@/components/ui/skeleton";
import { ProductCardSkeleton } from "@/features/catalog/components/product-card-skeleton";

/**
 * Home loading state (`D-131`): hero block at the same minimum height as the
 * real hero, followed by one product-section shell. Keeps LCP stable while the
 * featured catalogue streams in.
 */
export default function HomeLoading() {
  return (
    <div className="space-y-14 pb-16">
      <Skeleton className="h-[68vh] min-h-96 w-full rounded-none" />
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-9 w-80 max-w-full" />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
