import { Skeleton } from "@/components/ui/skeleton";

/**
 * Account loading state (`D-149`): content area only. The shell (identity +
 * nav rail) lives in the layout and never unmounts during account navigation,
 * so it must not have a skeleton.
 */
export default function AccountLoading() {
  return (
    <div className="min-w-0" aria-hidden="true">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-8 w-56 max-w-full" />
      <Skeleton className="mt-2 h-4 w-72 max-w-full" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}
