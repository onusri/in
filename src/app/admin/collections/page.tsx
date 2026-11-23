import Link from "next/link";
import { Layers } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requireAdmin } from "@/features/admin/auth";
import type { AdminCollectionState, AdminCollectionView } from "@/features/admin/collection-types";
import { getAdminCollections } from "@/features/admin/collections-queries";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

function asView(value: unknown): AdminCollectionView {
  return value === "archived" || value === "all" ? value : "current";
}

function scheduleText(startsAt: Date | null, endsAt: Date | null): string {
  if (startsAt && endsAt) {
    return `${dateFormatter.format(startsAt)} to ${dateFormatter.format(endsAt)}`;
  }
  if (startsAt) return `From ${dateFormatter.format(startsAt)}`;
  if (endsAt) return `Until ${dateFormatter.format(endsAt)}`;
  return "Always on";
}

export default async function AdminCollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; search?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const view = asView(params.view);
  const search = typeof params.search === "string" ? params.search : undefined;
  const collections = await getAdminCollections({ view, search });

  const isFiltered = Boolean(search) || view !== "current";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">Collections</h1>
          <p className="text-sm text-muted">{collections.length} result(s)</p>
        </div>
        <Link href="/admin/collections/new" className={buttonVariants({ size: "md" })}>
          New collection
        </Link>
      </div>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-surface p-4"
      >
        <div className="min-w-56 flex-1 space-y-1">
          <Label htmlFor="search">Search</Label>
          <Input id="search" name="search" defaultValue={search} placeholder="Name or slug" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="view">View</Label>
          <Select id="view" name="view" defaultValue={view}>
            <option value="current">Current</option>
            <option value="archived">Archived</option>
            <option value="all">All</option>
          </Select>
        </div>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
        <Link href="/admin/collections" className="text-sm underline">
          Reset
        </Link>
      </form>

      {collections.length === 0 ? (
        <EmptyState
          icon={<Layers className="size-5" aria-hidden="true" />}
          title={isFiltered ? "No collections match these filters." : "No collections yet."}
          description={
            isFiltered
              ? "Try a different search or view."
              : "Create a collection to group products into an edit."
          }
        >
          {!isFiltered ? (
            <Link href="/admin/collections/new" className={buttonVariants({ size: "sm" })}>
              New collection
            </Link>
          ) : null}
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                <th scope="col" className="p-3">
                  Collection
                </th>
                <th scope="col" className="p-3">
                  Status
                </th>
                <th scope="col" className="p-3">
                  Products
                </th>
                <th scope="col" className="p-3">
                  Updated
                </th>
                <th scope="col" className="p-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {collections.map((collection) => (
                <tr key={collection.id} className="border-b border-border/60 align-top">
                  <td className="p-3">
                    <Link
                      href={`/admin/collections/${collection.id}`}
                      className="font-medium text-ink underline"
                    >
                      {collection.name}
                    </Link>
                    <span className="block text-xs text-muted">{collection.slug}</span>
                  </td>
                  <td className="p-3">
                    <CollectionStateBadge state={collection.state} />
                    <span className="mt-1 block text-xs text-muted">
                      {scheduleText(collection.startsAt, collection.endsAt)}
                    </span>
                  </td>
                  <td className="p-3 tabular-nums">{collection.productCount}</td>
                  <td className="p-3 text-muted">{dateFormatter.format(collection.updatedAt)}</td>
                  <td className="p-3">
                    <Link
                      href={`/admin/collections/${collection.id}`}
                      className="text-sm font-medium underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CollectionStateBadge({ state }: { state: AdminCollectionState }) {
  if (state === "live") return <Badge variant="success">Live</Badge>;
  if (state === "scheduled") return <Badge variant="warning">Scheduled</Badge>;
  if (state === "inactive") return <Badge variant="warning">Hidden</Badge>;
  if (state === "ended") return <Badge variant="neutral">Ended</Badge>;
  return <Badge variant="neutral">Archived</Badge>;
}
