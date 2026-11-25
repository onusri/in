import { Skeleton } from "@/components/ui/skeleton";

/**
 * Single product-card loading shell (`D-131`): 1:1 image mat with the same
 * content rhythm as `ProductCard` (category, title, price, full action row)
 * so the grid never shifts when the real cards arrive. Shared by the listing
 * loading shell and the home loading state.
 */
export function ProductCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-square w-full rounded-lg" />
      <div className="space-y-2 pt-3.5">
        <Skeleton className="h-2.5 w-16" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-5 w-24" />
        <div className="flex gap-2">
          <Skeleton className="h-11 flex-1" />
          <Skeleton className="size-11 shrink-0" />
        </div>
      </div>
    </div>
  );
}
