import Link from "next/link";
import { Ruler } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requireAdmin } from "@/features/admin/auth";
import {
  getAdminSizeGuides,
  getSizeGuideCategoryOptions,
} from "@/features/admin/size-guides-queries";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

export default async function AdminSizeGuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const categoryId = typeof params.category === "string" ? params.category : undefined;
  const search = typeof params.search === "string" ? params.search : undefined;

  const [guides, categories] = await Promise.all([
    getAdminSizeGuides({ categoryId, search }),
    getSizeGuideCategoryOptions(),
  ]);

  const isFiltered = Boolean(search) || Boolean(categoryId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">Size guides</h1>
          <p className="text-sm text-muted">{guides.length} result(s)</p>
        </div>
        <Link href="/admin/size-guides/new" className={buttonVariants({ size: "md" })}>
          New size guide
        </Link>
      </div>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-surface p-4"
      >
        <div className="min-w-56 flex-1 space-y-1">
          <Label htmlFor="search">Search</Label>
          <Input id="search" name="search" defaultValue={search} placeholder="Guide or category" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="category">Category</Label>
          <Select id="category" name="category" defaultValue={categoryId ?? ""}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
        <Link href="/admin/size-guides" className="text-sm underline">
          Reset
        </Link>
      </form>

      {guides.length === 0 ? (
        <EmptyState
          icon={<Ruler className="size-5" aria-hidden="true" />}
          title={isFiltered ? "No size guides match these filters." : "No size guides yet."}
          description={
            isFiltered
              ? "Try a different search or category."
              : "Add one guide per category so product pages can show measurements."
          }
        >
          {!isFiltered ? (
            <Link href="/admin/size-guides/new" className={buttonVariants({ size: "sm" })}>
              New size guide
            </Link>
          ) : null}
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                <th scope="col" className="p-3">
                  Guide
                </th>
                <th scope="col" className="p-3">
                  Category
                </th>
                <th scope="col" className="p-3">
                  Unit
                </th>
                <th scope="col" className="p-3">
                  Rows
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
              {guides.map((guide) => (
                <tr key={guide.id} className="border-b border-border/60 align-top">
                  <td className="p-3">
                    <Link
                      href={`/admin/size-guides/${guide.id}`}
                      className="font-medium text-ink underline"
                    >
                      {guide.name}
                    </Link>
                  </td>
                  <td className="p-3">{guide.categoryName}</td>
                  <td className="p-3">{guide.unit}</td>
                  <td className="p-3 tabular-nums">{guide.rowCount}</td>
                  <td className="p-3 text-muted">{dateFormatter.format(guide.updatedAt)}</td>
                  <td className="p-3">
                    <Link
                      href={`/admin/size-guides/${guide.id}`}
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
