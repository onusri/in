"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { slugifyProduct } from "../lib/product-input";
import { saveProductAction } from "../product-actions";
import type {
  AdminCategoryOption,
  AdminCollectionOption,
  AdminProductEditorData,
  AdminProductFormPayload,
  AdminProductImageInput,
  AdminProductStatus,
  AdminProductType,
  AdminProductVariantInput,
} from "../product-types";

type FormState = AdminProductFormPayload;

const selectClass = "h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink";

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "You don't have permission to edit products.",
  INVALID_INPUT: "Please check all fields.",
  PRODUCT_NOT_FOUND: "Product not found.",
  CATEGORY_NOT_FOUND: "Choose a valid category.",
  COLLECTION_NOT_FOUND: "One of the selected collections no longer exists.",
  IMAGE_REQUIRED: "Add at least one image before publishing.",
  INVALID_IMAGE_URL: "Use an /images path or an ImageKit URL.",
  OPTION_REQUIRED: "Choose an option name and a value for every variant.",
  DUPLICATE_OPTION: "Variant option values must be unique.",
  INVALID_PRICE: "Enter a valid selling price.",
  INVALID_COMPARE_AT: "Compare-at price must be higher than the selling price.",
  INVALID_SKU: "Use letters, numbers, and hyphens for SKUs.",
  DUPLICATE_SKU: "One of the SKUs is already in use.",
  INVALID_STOCK: "Enter a valid stock quantity.",
  INVALID_LOW_STOCK: "Enter a valid low-stock threshold.",
  STOCK_BELOW_RESERVED: "Stock can't be lower than the reserved quantity.",
  INVALID_LEAD_TIME: "Enter a lead time in days for made-to-order pieces.",
  NO_ACTIVE_VARIANTS: "A published product needs at least one active variant.",
  SLUG_TAKEN: "That URL slug is already in use.",
  SLUG_REQUIRED: "Enter a URL slug using letters, numbers, or hyphens.",
  SAVE_FAILED: "Could not save the product. Please try again.",
};

const fallbackError = "Could not save the product. Please try again.";

function emptyImage(): AdminProductImageInput {
  return { url: "", alt: "" };
}

function emptyVariant(): AdminProductVariantInput {
  return {
    optionValue: "",
    sku: "",
    priceRupees: "",
    compareAtRupees: "",
    stock: "0",
    lowStockThreshold: "5",
    isActive: true,
  };
}

function toFormState(
  initial: AdminProductEditorData | undefined,
  fallbackCategoryId: string,
): FormState {
  if (initial) {
    return {
      title: initial.title,
      slug: initial.slug,
      shortDescription: initial.shortDescription,
      description: initial.description,
      categoryId: initial.categoryId,
      status: initial.status,
      productType: initial.productType,
      brand: initial.brand,
      material: initial.material,
      occasion: initial.occasion,
      seoTitle: initial.seoTitle,
      seoDescription: initial.seoDescription,
      ogImage: initial.ogImage,
      isFeatured: initial.isFeatured,
      isMadeToOrder: initial.isMadeToOrder,
      leadTimeDays: initial.leadTimeDays,
      optionName: initial.optionName,
      images: initial.images.length > 0 ? initial.images : [emptyImage()],
      variants: initial.variants.length > 0 ? initial.variants : [emptyVariant()],
      collectionIds: initial.collectionIds,
    };
  }

  return {
    title: "",
    slug: "",
    shortDescription: "",
    description: "",
    categoryId: fallbackCategoryId,
    status: "DRAFT",
    productType: "JEWELLERY",
    brand: "",
    material: "",
    occasion: "",
    seoTitle: "",
    seoDescription: "",
    ogImage: "",
    isFeatured: false,
    isMadeToOrder: false,
    leadTimeDays: "",
    optionName: "Size",
    images: [emptyImage()],
    variants: [emptyVariant()],
    collectionIds: [],
  };
}

export function ProductForm({
  initial,
  categories,
  collections,
}: {
  initial?: AdminProductEditorData;
  categories: AdminCategoryOption[];
  collections: AdminCollectionOption[];
}) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => toFormState(initial, categories[0]?.id ?? ""));
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const isEdit = Boolean(initial);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function updateImage(index: number, key: keyof AdminProductImageInput, value: string) {
    setForm((previous) => ({
      ...previous,
      images: previous.images.map((image, imageIndex) =>
        imageIndex === index ? { ...image, [key]: value } : image,
      ),
    }));
  }

  function addImage() {
    setForm((previous) =>
      previous.images.length >= 8
        ? previous
        : { ...previous, images: [...previous.images, emptyImage()] },
    );
  }

  function removeImage(index: number) {
    setForm((previous) => ({
      ...previous,
      images:
        previous.images.length <= 1
          ? [emptyImage()]
          : previous.images.filter((_, imageIndex) => imageIndex !== index),
    }));
  }

  function updateVariant<K extends keyof AdminProductVariantInput>(
    index: number,
    key: K,
    value: AdminProductVariantInput[K],
  ) {
    setForm((previous) => ({
      ...previous,
      variants: previous.variants.map((variant, variantIndex) =>
        variantIndex === index ? { ...variant, [key]: value } : variant,
      ),
    }));
  }

  function addVariant() {
    setForm((previous) => ({
      ...previous,
      variants: [...previous.variants, emptyVariant()],
    }));
  }

  function removeVariant(index: number) {
    setForm((previous) => ({
      ...previous,
      variants:
        previous.variants.length <= 1
          ? previous.variants
          : previous.variants.filter((_, variantIndex) => variantIndex !== index),
    }));
  }

  function toggleCollection(collectionId: string) {
    setForm((previous) => ({
      ...previous,
      collectionIds: previous.collectionIds.includes(collectionId)
        ? previous.collectionIds.filter((id) => id !== collectionId)
        : [...previous.collectionIds, collectionId],
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    startTransition(async () => {
      try {
        const result = await saveProductAction({ id: initial?.id, values: form });
        if (!result.ok) {
          setError(errorMessages[result.error] ?? fallbackError);
          return;
        }

        if (initial) {
          setMessage("Product saved.");
          setForm((previous) => ({ ...previous, slug: result.slug }));
          router.refresh();
          return;
        }

        router.push(`/admin/products/${result.productId}`);
      } catch {
        setError(fallbackError);
      }
    });
  }

  return (
    <form id="product-form" onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">
            {isEdit ? "Edit product" : "New product"}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/products"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Cancel
          </Link>
          <Button type="submit" isLoading={isPending}>
            Save product
          </Button>
        </div>
      </div>

      {error ? (
        <p className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-md bg-success/10 px-3 py-2 text-sm text-success" role="status">
          {message}
        </p>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basics</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={form.title}
                  onChange={(event) => setField("title", event.target.value)}
                  maxLength={120}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">URL slug</Label>
                <Input
                  id="slug"
                  value={form.slug}
                  onChange={(event) => setField("slug", event.target.value)}
                  onBlur={() => {
                    if (!form.slug && form.title) setField("slug", slugifyProduct(form.title));
                  }}
                  placeholder="auto from title"
                  maxLength={100}
                />
                <p className="text-xs text-muted">/product/{form.slug || "…"}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="categoryId">Category</Label>
                <select
                  id="categoryId"
                  value={form.categoryId}
                  onChange={(event) => setField("categoryId", event.target.value)}
                  className={selectClass}
                  required
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="shortDescription">Short description</Label>
                <Textarea
                  id="shortDescription"
                  value={form.shortDescription}
                  onChange={(event) => setField("shortDescription", event.target.value)}
                  rows={2}
                  maxLength={300}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(event) => setField("description", event.target.value)}
                  rows={8}
                  maxLength={10_000}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="material">Material</Label>
                <Input
                  id="material"
                  value={form.material}
                  onChange={(event) => setField("material", event.target.value)}
                  maxLength={80}
                  placeholder="Kundan, pearls, gold-tone finish"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="occasion">Occasion</Label>
                <Input
                  id="occasion"
                  value={form.occasion}
                  onChange={(event) => setField("occasion", event.target.value)}
                  maxLength={80}
                  placeholder="Bridal / Festive / Everyday"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  value={form.brand}
                  onChange={(event) => setField("brand", event.target.value)}
                  maxLength={80}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle>Images</CardTitle>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={addImage}
                  disabled={form.images.length >= 8}
                >
                  Add image
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted">
                First image is the primary image. Use /images paths or ImageKit URLs; uploads are
                pending.
              </p>
              {form.images.map((image, index) => (
                <div
                  key={index}
                  className="grid gap-2 rounded-md border border-border p-3 sm:grid-cols-[1.4fr_1fr_auto] sm:items-end"
                >
                  <div className="space-y-1">
                    <Label htmlFor={`image-url-${index}`}>Image URL</Label>
                    <Input
                      id={`image-url-${index}`}
                      value={image.url}
                      onChange={(event) => updateImage(index, "url", event.target.value)}
                      placeholder="/images/products/…"
                      maxLength={500}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor={`image-alt-${index}`}>Alt text</Label>
                    <Input
                      id={`image-alt-${index}`}
                      value={image.alt}
                      onChange={(event) => updateImage(index, "alt", event.target.value)}
                      maxLength={160}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeImage(index)}
                    disabled={form.images.length <= 1}
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle>Variants</CardTitle>
                <Button type="button" variant="secondary" size="sm" onClick={addVariant}>
                  Add variant
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="max-w-sm space-y-2">
                <Label htmlFor="optionName">Option name</Label>
                <Input
                  id="optionName"
                  value={form.optionName}
                  onChange={(event) => setField("optionName", event.target.value)}
                  maxLength={40}
                  placeholder="Size / Finish / Length"
                  required
                />
                <p className="text-xs text-muted">
                  One option dimension per product (e.g. Size). Leave SKU blank to generate it.
                </p>
              </div>

              {form.variants.map((variant, index) => (
                <div
                  key={variant.id ?? `new-${index}`}
                  className="space-y-3 rounded-md border border-border p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-medium text-ink">
                      Variant {index + 1}
                      {variant.id ? <span className="text-muted"> · existing</span> : null}
                    </p>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 text-sm text-ink">
                        <input
                          type="checkbox"
                          checked={variant.isActive}
                          onChange={(event) =>
                            updateVariant(index, "isActive", event.target.checked)
                          }
                          className="size-4 accent-accent"
                        />
                        Active
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeVariant(index)}
                        disabled={form.variants.length <= 1}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-1">
                      <Label htmlFor={`variant-option-${index}`}>Option value</Label>
                      <Input
                        id={`variant-option-${index}`}
                        value={variant.optionValue}
                        onChange={(event) =>
                          updateVariant(index, "optionValue", event.target.value)
                        }
                        maxLength={60}
                        placeholder="M / Gold-tone"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor={`variant-sku-${index}`}>SKU</Label>
                      <Input
                        id={`variant-sku-${index}`}
                        value={variant.sku}
                        onChange={(event) => updateVariant(index, "sku", event.target.value)}
                        maxLength={64}
                        placeholder="Auto-generated"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor={`variant-price-${index}`}>Price (₹)</Label>
                      <Input
                        id={`variant-price-${index}`}
                        value={variant.priceRupees}
                        onChange={(event) =>
                          updateVariant(index, "priceRupees", event.target.value)
                        }
                        inputMode="decimal"
                        placeholder="2499"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor={`variant-compare-${index}`}>Compare-at (₹)</Label>
                      <Input
                        id={`variant-compare-${index}`}
                        value={variant.compareAtRupees}
                        onChange={(event) =>
                          updateVariant(index, "compareAtRupees", event.target.value)
                        }
                        inputMode="decimal"
                        placeholder="Optional"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor={`variant-stock-${index}`}>Stock on hand</Label>
                      <Input
                        id={`variant-stock-${index}`}
                        value={variant.stock}
                        onChange={(event) => updateVariant(index, "stock", event.target.value)}
                        inputMode="numeric"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor={`variant-low-${index}`}>Low-stock alert at</Label>
                      <Input
                        id={`variant-low-${index}`}
                        value={variant.lowStockThreshold}
                        onChange={(event) =>
                          updateVariant(index, "lowStockThreshold", event.target.value)
                        }
                        inputMode="numeric"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted">
                Removing an existing variant archives it on save; it is not deleted from past
                orders.
              </p>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Publishing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  value={form.status}
                  onChange={(event) => setField("status", event.target.value as AdminProductStatus)}
                  className={selectClass}
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="productType">Product type</Label>
                <select
                  id="productType"
                  value={form.productType}
                  onChange={(event) =>
                    setField("productType", event.target.value as AdminProductType)
                  }
                  className={selectClass}
                >
                  <option value="JEWELLERY">Jewellery</option>
                  <option value="OUTFIT">Outfit</option>
                </select>
              </div>

              <label className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(event) => setField("isFeatured", event.target.checked)}
                  className="mt-0.5 size-4 accent-accent"
                />
                <span>
                  <span className="font-medium text-ink">Featured</span>
                  <span className="block text-xs text-muted">Show on the home page.</span>
                </span>
              </label>

              <label className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isMadeToOrder}
                  onChange={(event) => setField("isMadeToOrder", event.target.checked)}
                  className="mt-0.5 size-4 accent-accent"
                />
                <span>
                  <span className="font-medium text-ink">Made to order</span>
                  <span className="block text-xs text-muted">Show the lead time on the PDP.</span>
                </span>
              </label>

              {form.isMadeToOrder ? (
                <div className="space-y-2">
                  <Label htmlFor="leadTimeDays">Lead time (days)</Label>
                  <Input
                    id="leadTimeDays"
                    value={form.leadTimeDays}
                    onChange={(event) => setField("leadTimeDays", event.target.value)}
                    inputMode="numeric"
                    placeholder="21"
                    required
                  />
                </div>
              ) : null}

              <p className="text-xs text-muted">
                Published products need at least one image and one active variant.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Collections</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {collections.length === 0 ? (
                <p className="text-sm text-muted">No collections yet.</p>
              ) : (
                collections.map((collection) => (
                  <label key={collection.id} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={form.collectionIds.includes(collection.id)}
                      onChange={() => toggleCollection(collection.id)}
                      className="size-4 accent-accent"
                    />
                    <span className="text-ink">{collection.name}</span>
                  </label>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SEO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO title</Label>
                <Input
                  id="seoTitle"
                  value={form.seoTitle}
                  onChange={(event) => setField("seoTitle", event.target.value)}
                  maxLength={70}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO description</Label>
                <Textarea
                  id="seoDescription"
                  value={form.seoDescription}
                  onChange={(event) => setField("seoDescription", event.target.value)}
                  rows={3}
                  maxLength={160}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ogImage">Social image URL</Label>
                <Input
                  id="ogImage"
                  value={form.ogImage}
                  onChange={(event) => setField("ogImage", event.target.value)}
                  maxLength={500}
                />
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Link
          href="/admin/products"
          className={buttonVariants({ variant: "secondary", size: "md" })}
        >
          Cancel
        </Link>
        <Button type="submit" isLoading={isPending}>
          Save product
        </Button>
      </div>
    </form>
  );
}
