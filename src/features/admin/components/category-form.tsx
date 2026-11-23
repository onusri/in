"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  archiveCategoryAction,
  restoreCategoryAction,
  saveCategoryAction,
} from "../categories-actions";
import type { AdminCategoryEditorData, AdminCategoryFormPayload } from "../category-types";
import { parseCategorySortOrder } from "../lib/category-input";
import { slugifyProduct } from "../lib/product-input";

type FieldName = "name" | "slug" | "description" | "seoTitle" | "seoDescription" | "sortOrder";

type FieldErrors = Partial<Record<FieldName, string>>;

type FormState = AdminCategoryFormPayload;

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "You don't have permission to edit categories.",
  INVALID_INPUT: "Please check all fields.",
  CATEGORY_NOT_FOUND: "Category not found.",
  SLUG_REQUIRED: "Enter a URL slug using letters, numbers, or hyphens.",
  SLUG_TAKEN: "That URL slug is already in use.",
  INVALID_SORT_ORDER: "Enter a sort order from 0 to 999.",
  CATEGORY_HAS_PRODUCTS: "Move this category's products to another category before archiving.",
  SAVE_FAILED: "Could not save the category. Please try again.",
};

const fallbackError = "Could not save the category. Please try again.";

function toFormState(initial?: AdminCategoryEditorData): FormState {
  if (initial) {
    return {
      name: initial.name,
      slug: initial.slug,
      description: initial.description,
      seoTitle: initial.seoTitle,
      seoDescription: initial.seoDescription,
      sortOrder: initial.sortOrder,
      isActive: initial.isActive,
    };
  }

  return {
    name: "",
    slug: "",
    description: "",
    seoTitle: "",
    seoDescription: "",
    sortOrder: "0",
    isActive: false,
  };
}

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();

  if (name.length < 2) {
    errors.name = "Enter a category name (2-80 characters).";
  } else if (name.length > 80) {
    errors.name = "Keep the name to 80 characters or fewer.";
  }

  const slug = values.slug.trim();
  if (slug.length > 100) {
    errors.slug = "Keep the slug to 100 characters or fewer.";
  } else if (slug && !slugifyProduct(slug)) {
    errors.slug = "Use letters, numbers, and hyphens for the slug.";
  }

  if (values.description.trim().length > 500) {
    errors.description = "Keep the description to 500 characters or fewer.";
  }

  if (values.seoTitle.trim().length > 70) {
    errors.seoTitle = "Keep the SEO title to 70 characters or fewer.";
  }

  if (values.seoDescription.trim().length > 160) {
    errors.seoDescription = "Keep the SEO description to 160 characters or fewer.";
  }

  if (parseCategorySortOrder(values.sortOrder) === null) {
    errors.sortOrder = "Enter a sort order from 0 to 999.";
  }

  return errors;
}

export function CategoryForm({ initial }: { initial?: AdminCategoryEditorData }) {
  const router = useRouter();
  const summaryRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(() => toFormState(initial));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [archived, setArchived] = useState(initial?.archived ?? false);
  const [confirmArchive, setConfirmArchive] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const [isStatusPending, startStatus] = useTransition();

  const isEdit = Boolean(initial);
  const errorEntries = Object.entries(errors) as [FieldName, string][];
  const hasErrors = errorEntries.length > 0 || Boolean(formError);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function focusSummary() {
    window.requestAnimationFrame(() => summaryRef.current?.focus());
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setMessage(null);

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusSummary();
      return;
    }

    startSaving(async () => {
      try {
        const result = await saveCategoryAction({ id: initial?.id, values: form });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        if (initial) {
          setMessage("Category saved.");
          setForm((previous) => ({ ...previous, slug: result.slug }));
          router.refresh();
          return;
        }

        router.push(`/admin/categories/${result.categoryId}`);
      } catch {
        setFormError(fallbackError);
        focusSummary();
      }
    });
  }

  function handleArchive() {
    if (!initial) return;
    setFormError(null);
    setMessage(null);

    startStatus(async () => {
      try {
        const result = await archiveCategoryAction({ id: initial.id });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        setArchived(true);
        setConfirmArchive(false);
        setForm((previous) => ({ ...previous, isActive: false }));
        setMessage("Category archived.");
        router.refresh();
      } catch {
        setFormError(fallbackError);
        focusSummary();
      }
    });
  }

  function handleRestore() {
    if (!initial) return;
    setFormError(null);
    setMessage(null);

    startStatus(async () => {
      try {
        const result = await restoreCategoryAction({ id: initial.id });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        setArchived(false);
        setForm((previous) => ({ ...previous, isActive: false }));
        setMessage("Category restored. It stays hidden until you set it live.");
        router.refresh();
      } catch {
        setFormError(fallbackError);
        focusSummary();
      }
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">
            {isEdit ? "Edit category" : "New category"}
          </h1>
          {initial ? (
            <p className="text-sm text-muted">
              {initial.productCount} product(s) use this category.
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/categories"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Cancel
          </Link>
          <Button type="submit" isLoading={isSaving}>
            Save category
          </Button>
        </div>
      </div>

      {hasErrors ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger"
        >
          <p className="font-medium">{formError ?? "Check the highlighted fields."}</p>
          {errorEntries.length > 0 ? (
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {errorEntries.map(([field, fieldMessage]) => (
                <li key={field}>
                  <a href={`#${field}`} className="underline">
                    {fieldMessage}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {message ? (
        <p className="rounded-md bg-success/10 px-3 py-2 text-sm text-success" role="status">
          {message}
        </p>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Basics</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              onBlur={() => {
                if (!form.slug && form.name) setField("slug", slugifyProduct(form.name));
              }}
              maxLength={80}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              required
            />
            {errors.name ? (
              <p id="name-error" className="text-xs text-danger">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">URL slug</Label>
            <Input
              id="slug"
              value={form.slug}
              onChange={(event) => setField("slug", event.target.value)}
              onBlur={() => {
                if (!form.slug && form.name) setField("slug", slugifyProduct(form.name));
              }}
              placeholder="auto from name"
              maxLength={100}
              aria-invalid={errors.slug ? true : undefined}
              aria-describedby={errors.slug ? "slug-error" : "slug-help"}
            />
            {errors.slug ? (
              <p id="slug-error" className="text-xs text-danger">
                {errors.slug}
              </p>
            ) : (
              <p id="slug-help" className="text-xs text-muted">
                /shop/{form.slug || "."}. Changing this changes the shop URL.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="sortOrder">Sort order</Label>
            <Input
              id="sortOrder"
              type="number"
              min={0}
              max={999}
              step={1}
              value={form.sortOrder}
              onChange={(event) => setField("sortOrder", event.target.value)}
              aria-invalid={errors.sortOrder ? true : undefined}
              aria-describedby={errors.sortOrder ? "sortOrder-error" : "sortOrder-help"}
            />
            {errors.sortOrder ? (
              <p id="sortOrder-error" className="text-xs text-danger">
                {errors.sortOrder}
              </p>
            ) : (
              <p id="sortOrder-help" className="text-xs text-muted">
                Lower numbers appear first in navigation.
              </p>
            )}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              rows={4}
              maxLength={500}
              aria-invalid={errors.description ? true : undefined}
              aria-describedby={errors.description ? "description-error" : undefined}
            />
            {errors.description ? (
              <p id="description-error" className="text-xs text-danger">
                {errors.description}
              </p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Search appearance</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="seoTitle">SEO title</Label>
            <Input
              id="seoTitle"
              value={form.seoTitle}
              onChange={(event) => setField("seoTitle", event.target.value)}
              maxLength={70}
              aria-invalid={errors.seoTitle ? true : undefined}
              aria-describedby={errors.seoTitle ? "seoTitle-error" : "seoTitle-help"}
            />
            {errors.seoTitle ? (
              <p id="seoTitle-error" className="text-xs text-danger">
                {errors.seoTitle}
              </p>
            ) : (
              <p id="seoTitle-help" className="text-xs text-muted">
                Used in the page title; &quot; | ONUSRI&quot; is appended.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="seoDescription">SEO description</Label>
            <Textarea
              id="seoDescription"
              value={form.seoDescription}
              onChange={(event) => setField("seoDescription", event.target.value)}
              rows={3}
              maxLength={160}
              aria-invalid={errors.seoDescription ? true : undefined}
              aria-describedby={
                errors.seoDescription ? "seoDescription-error" : "seoDescription-help"
              }
            />
            {errors.seoDescription ? (
              <p id="seoDescription-error" className="text-xs text-danger">
                {errors.seoDescription}
              </p>
            ) : (
              <p id="seoDescription-help" className="text-xs text-muted">
                Falls back to the description when blank.
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Visibility</CardTitle>
        </CardHeader>
        <CardContent>
          <label className="flex items-start gap-3 rounded-md border border-border p-3 text-sm text-ink">
            <input
              id="isActive"
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => setField("isActive", event.target.checked)}
              className="mt-0.5 size-4 accent-accent"
            />
            <span>
              <span className="font-medium">Live on the storefront</span>
              <span className="mt-1 block text-xs text-muted">
                Hidden categories stay editable but leave navigation, the shop page, and the
                sitemap.
              </span>
            </span>
          </label>
        </CardContent>
      </Card>

      {initial ? (
        <Card>
          <CardHeader>
            <CardTitle>{archived ? "Restore category" : "Archive category"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {archived ? (
              <>
                <p className="text-sm text-muted">
                  Restoring keeps the category hidden. Set it live when you are ready.
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleRestore}
                  isLoading={isStatusPending}
                >
                  Restore category
                </Button>
              </>
            ) : initial.productCount > 0 ? (
              <>
                <p className="text-sm text-muted">
                  {initial.productCount} product(s) use this category. Move them to another category
                  before archiving.
                </p>
                <Link
                  href={`/admin/products?category=${initial.id}`}
                  className="text-sm font-medium underline"
                >
                  View products
                </Link>
              </>
            ) : confirmArchive ? (
              <>
                <p className="text-sm text-muted">
                  Archiving hides this category from the shop, navigation, and sitemap. It can be
                  restored later.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="danger"
                    onClick={handleArchive}
                    isLoading={isStatusPending}
                  >
                    Yes, archive
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setConfirmArchive(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-muted">
                  Archiving hides this category. Products stay published when they exist, so a
                  category with products must be emptied first.
                </p>
                <Button type="button" variant="secondary" onClick={() => setConfirmArchive(true)}>
                  Archive category
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      ) : null}
    </form>
  );
}
