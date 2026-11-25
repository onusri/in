import { Skeleton } from "@/components/ui/skeleton";
import { ProductCardSkeleton } from "@/features/catalog/components/product-card-skeleton";
import { cn } from "@/lib/cn";

/**
 * Loading shell mirroring the `ShopCatalog` layout (`D-124`/`D-126`): compact
 * breadcrumb, quiet title strip, mobile Filters button, sticky sidebar rail on
 * desktop, and product cards with 1:1 image mats. Used by every `loading.tsx`
 * on listing routes so the skeleton matches the page that replaces it.
 */
export function CatalogLoadingSkeleton({
  cards = 8,
  withBreadcrumb = true,
  gridClassName,
}: {
  cards?: number;
  withBreadcrumb?: boolean;
  gridClassName?: string;
}) {
  return (
    <>
      {withBreadcrumb ? <Skeleton className="h-3 w-40" /> : null}
      <Skeleton className="mt-4 h-16 w-full" />

      <div className="mt-6 grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <div className="hidden lg:block" aria-hidden="true">
          <div className="space-y-2">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-16" />
          </div>
          {[0, 1, 2, 3].map((group) => (
            <div key={group} className="mt-5 space-y-2 border-t border-border pt-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-5/6" />
              <Skeleton className="h-8 w-4/6" />
            </div>
          ))}
        </div>

        <div className="min-w-0">
          <Skeleton className="mb-4 h-11 w-full lg:hidden" />
          <div className={cn("grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4", gridClassName)}>
            {Array.from({ length: cards }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
