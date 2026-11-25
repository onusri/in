import { Skeleton } from "@/components/ui/skeleton";

/**
 * Collections index loading state (`D-131`): header block plus the 3-column
 * 4:5 collection-card shells the page renders.
 */
export default function CollectionsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-3 w-40" />
      <Skeleton className="mt-4 h-16 w-full" />
      <Skeleton className="mt-4 h-4 max-w-2xl" />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[4/5] w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}
