import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requireAdmin } from "@/features/admin/auth";
import { getAdminCategoryOptions, getAdminProducts } from "@/features/admin/products-queries";
import { formatInr } from "@/lib/money";

const statusOptions = ["", "DRAFT", "PUBLISHED", "ARCHIVED"];

const emptyMessage = "No products match these filters.";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; category?: string; search?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const status = typeof params.status === "string" ? params.status : undefined;
  const categoryId = typeof params.category === "string" ? params.category : undefined;
  const search = typeof params.search === "string" ? params.search : undefined;

  const [products, categories] = await Promise.all([
    getAdminProducts({ status, categoryId, search }),
    getAdminCategoryOptions(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">Products</h1>
          <p className="text-sm text-muted">{products.length} result(s)</p>
        </div>
        <Link href="/admin/products/new" className={buttonVariants({ size: "md" })}>
          New product
        </Link>
      </div>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-surface p-4"
      >
        <div className="min-w-56 flex-1 space-y-1">
          <Label htmlFor="search">Search</Label>
          <Input id="search" name="search" defaultValue={search} placeholder="Title, slug or SKU" />
        </div>
        <div className="space-y-1">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue={status ?? ""}>
            {statusOptions.map((option) => (
              <option key={option || "all"} value={option}>
                {option || "All statuses"}
              </option>
            ))}
          </Select>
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
        <Link href="/admin/products" className="text-sm underline">
          Reset
        </Link>
      </form>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
              <th scope="col" className="p-3">
                Product
              </th>
              <th scope="col" className="p-3">
                Status
              </th>
              <th scope="col" className="p-3">
                Price
              </th>
              <th scope="col" className="p-3">
                Stock
              </th>
              <th scope="col" className="p-3">
                Variants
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
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border/60 align-top">
                <td className="p-3">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="font-medium text-ink underline"
                  >
                    {product.title}
                  </Link>
                  <span className="block text-xs text-muted">{product.slug}</span>
                  <span className="block text-xs text-muted">{product.categoryName}</span>
                </td>
                <td className="p-3">
                  <ProductStatusBadge status={product.status} />
                </td>
                <td className="p-3 tabular-nums">
                  {product.activeVariants === 0
                    ? "—"
                    : product.priceMinPaise === product.priceMaxPaise
                      ? formatInr(product.priceMinPaise)
                      : `${formatInr(product.priceMinPaise)} – ${formatInr(product.priceMaxPaise)}`}
                </td>
                <td className="p-3">
                  <Badge
                    variant={
                      product.stock === 0 ? "danger" : product.stock <= 5 ? "warning" : "neutral"
                    }
                  >
                    {product.stock} available
                  </Badge>
                </td>
                <td className="p-3">
                  {product.activeVariants} active / {product.totalVariants}
                </td>
                <td className="p-3 text-muted">
                  {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(
                    product.updatedAt,
                  )}
                </td>
                <td className="p-3">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="text-sm font-medium underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 ? <p className="p-6 text-sm text-muted">{emptyMessage}</p> : null}
      </div>
    </div>
  );
}

function ProductStatusBadge({ status }: { status: string }) {
  if (status === "PUBLISHED") return <Badge variant="success">Published</Badge>;
  if (status === "ARCHIVED") return <Badge variant="neutral">Archived</Badge>;
  return <Badge variant="warning">Draft</Badge>;
}
