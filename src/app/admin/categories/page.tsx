import Link from "next/link";
import { Tags } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requireAdmin } from "@/features/admin/auth";
import { getAdminCategories } from "@/features/admin/categories-queries";
import type { AdminCategoryState, AdminCategoryView } from "@/features/admin/category-types";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

function asView(value: unknown): AdminCategoryView {
  return value === "archived" || value === "all" ? value : "current";
}

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; search?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const view = asView(params.view);
  const search = typeof params.search === "string" ? params.search : undefined;
  const categories = await getAdminCategories({ view, search });

  const isFiltered = Boolean(search) || view !== "current";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">Categories</h1>
          <p className="text-sm text-muted">{categories.length} result(s)</p>
        </div>
        <Link href="/admin/categories/new" className={buttonVariants({ size: "md" })}>
          New category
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
        <Link href="/admin/categories" className="text-sm underline">
          Reset
        </Link>
      </form>

      {categories.length === 0 ? (
        <EmptyState
          icon={<Tags className="size-5" aria-hidden="true" />}
          title={isFiltered ? "No categories match these filters." : "No categories yet."}
          description={
            isFiltered
              ? "Try a different search or view."
              : "Create a category to organise the shop."
          }
        >
          {!isFiltered ? (
            <Link href="/admin/categories/new" className={buttonVariants({ size: "sm" })}>
              New category
            </Link>
          ) : null}
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                <th scope="col" className="p-3">
                  Category
                </th>
                <th scope="col" className="p-3">
                  Status
                </th>
                <th scope="col" className="p-3">
                  Order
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
              {categories.map((category) => (
                <tr key={category.id} className="border-b border-border/60 align-top">
                  <td className="p-3">
                    <Link
                      href={`/admin/categories/${category.id}`}
                      className="font-medium text-ink underline"
                    >
                      {category.name}
                    </Link>
                    <span className="block text-xs text-muted">{category.slug}</span>
                  </td>
                  <td className="p-3">
                    <CategoryStateBadge state={category.state} />
                  </td>
                  <td className="p-3 tabular-nums">{category.sortOrder}</td>
                  <td className="p-3 tabular-nums">{category.productCount}</td>
                  <td className="p-3 text-muted">{dateFormatter.format(category.updatedAt)}</td>
                  <td className="p-3">
                    <Link
                      href={`/admin/categories/${category.id}`}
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

function CategoryStateBadge({ state }: { state: AdminCategoryState }) {
  if (state === "live") return <Badge variant="success">Live</Badge>;
  if (state === "inactive") return <Badge variant="warning">Hidden</Badge>;
  return <Badge variant="neutral">Archived</Badge>;
}
