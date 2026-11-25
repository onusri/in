import { Skeleton } from "@/components/ui/skeleton";

export default function CartLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-3 w-40" />
      <Skeleton className="mt-4 h-16 w-full" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex gap-4 border-b border-border py-5">
              <Skeleton className="aspect-[4/5] w-24 shrink-0" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-11 w-40" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-fit space-y-4 rounded-lg border border-border bg-surface p-6">
          <Skeleton className="h-6 w-40" />
          <div className="space-y-3 border-t border-border pt-5">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    </div>
  );
}
