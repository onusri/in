"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { AdminCollectionEditorData, AdminCollectionFormPayload } from "../collection-types";
import {
  archiveCollectionAction,
  restoreCollectionAction,
  saveCollectionAction,
} from "../collections-actions";
import { parseCollectionDate } from "../lib/collection-input";
import { isValidImageUrl, slugifyProduct } from "../lib/product-input";

type FieldName = "name" | "slug" | "description" | "heroImage" | "startsAt" | "endsAt";

type FieldErrors = Partial<Record<FieldName, string>>;

type FormState = AdminCollectionFormPayload;

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "You don't have permission to edit collections.",
  INVALID_INPUT: "Please check all fields.",
  COLLECTION_NOT_FOUND: "Collection not found.",
  INVALID_DATE: "Enter valid start and end dates.",
  INVALID_DATE_RANGE: "The end date must be on or after the start date.",
  INVALID_IMAGE_URL: "Use an /images path or an ImageKit URL.",
  SLUG_REQUIRED: "Enter a URL slug using letters, numbers, or hyphens.",
  SLUG_TAKEN: "That URL slug is already in use.",
  SAVE_FAILED: "Could not save the collection. Please try again.",
};

const fallbackError = "Could not save the collection. Please try again.";

function toFormState(initial?: AdminCollectionEditorData): FormState {
  if (initial) {
    return {
      name: initial.name,
      slug: initial.slug,
      description: initial.description,
      heroImage: initial.heroImage,
      isActive: initial.isActive,
      startsAt: initial.startsAt,
      endsAt: initial.endsAt,
    };
  }

  return {
    name: "",
    slug: "",
    description: "",
    heroImage: "",
    isActive: false,
    startsAt: "",
    endsAt: "",
  };
}

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();

  if (name.length < 2) {
    errors.name = "Enter a collection name (2-80 characters).";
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

  const heroImage = values.heroImage.trim();
  if (heroImage && !isValidImageUrl(heroImage)) {
    errors.heroImage = "Use an /images path or an ImageKit URL.";
  }

  const startsAt = parseCollectionDate(values.startsAt, "start");
  if (!startsAt.ok) errors.startsAt = "Enter a valid start date.";

  const endsAt = parseCollectionDate(values.endsAt, "end");
  if (!endsAt.ok) errors.endsAt = "Enter a valid end date.";

  if (
    startsAt.ok &&
    endsAt.ok &&
    startsAt.date &&
    endsAt.date &&
    endsAt.date.getTime() < startsAt.date.getTime()
  ) {
    errors.endsAt = "The end date must be on or after the start date.";
  }

  return errors;
}

export function CollectionForm({ initial }: { initial?: AdminCollectionEditorData }) {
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
        const result = await saveCollectionAction({ id: initial?.id, values: form });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        if (initial) {
          setMessage("Collection saved.");
          setForm((previous) => ({ ...previous, slug: result.slug }));
          router.refresh();
          return;
        }

        router.push(`/admin/collections/${result.collectionId}`);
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
        const result = await archiveCollectionAction({ id: initial.id });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        setArchived(true);
        setConfirmArchive(false);
        setForm((previous) => ({ ...previous, isActive: false }));
        setMessage("Collection archived.");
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
        const result = await restoreCollectionAction({ id: initial.id });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        setArchived(false);
        setForm((previous) => ({ ...previous, isActive: false }));
        setMessage("Collection restored. It stays hidden until you set it live.");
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
            {isEdit ? "Edit collection" : "New collection"}
          </h1>
          {initial ? (
            <p className="text-sm text-muted">
              {initial.productCount} product(s) linked. Assign products from the product editor.
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/collections"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Cancel
          </Link>
          <Button type="submit" isLoading={isSaving}>
            Save collection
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

          <div className="space-y-2 sm:col-span-2">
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
                /collections/{form.slug || "."}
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
          <CardTitle>Artwork</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor="heroImage">Hero image URL</Label>
          <Input
            id="heroImage"
            value={form.heroImage}
            onChange={(event) => setField("heroImage", event.target.value)}
            placeholder="/images/collections/bridal.jpg or https://ik.imagekit.io/..."
            maxLength={500}
            aria-invalid={errors.heroImage ? true : undefined}
            aria-describedby={errors.heroImage ? "heroImage-error" : "heroImage-help"}
          />
          {errors.heroImage ? (
            <p id="heroImage-error" className="text-xs text-danger">
              {errors.heroImage}
            </p>
          ) : (
            <p id="heroImage-help" className="text-xs text-muted">
              Use an /images path or an ImageKit URL. The current collection artwork is used when
              blank.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Visibility & schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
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
                Hidden collections stay editable and off the storefront.
              </span>
            </span>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startsAt">Starts on</Label>
              <Input
                id="startsAt"
                type="date"
                value={form.startsAt}
                onChange={(event) => setField("startsAt", event.target.value)}
                aria-invalid={errors.startsAt ? true : undefined}
                aria-describedby={errors.startsAt ? "startsAt-error" : "dates-help"}
              />
              {errors.startsAt ? (
                <p id="startsAt-error" className="text-xs text-danger">
                  {errors.startsAt}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="endsAt">Ends on</Label>
              <Input
                id="endsAt"
                type="date"
                value={form.endsAt}
                onChange={(event) => setField("endsAt", event.target.value)}
                aria-invalid={errors.endsAt ? true : undefined}
                aria-describedby={errors.endsAt ? "endsAt-error" : "dates-help"}
              />
              {errors.endsAt ? (
                <p id="endsAt-error" className="text-xs text-danger">
                  {errors.endsAt}
                </p>
              ) : null}
            </div>
          </div>

          <p id="dates-help" className="text-xs text-muted">
            Dates use India Standard Time. Leave either date blank for no limit. The collection
            hides before the start date and after the end date.
          </p>
        </CardContent>
      </Card>

      {initial ? (
        <Card>
          <CardHeader>
            <CardTitle>{archived ? "Restore collection" : "Archive collection"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted">
              {archived
                ? "Restoring keeps the collection hidden. Set it live when you are ready."
                : "Archiving hides this collection from the storefront. Products stay published and linked; you can restore it later."}
            </p>

            {archived ? (
              <Button
                type="button"
                variant="secondary"
                onClick={handleRestore}
                isLoading={isStatusPending}
              >
                Restore collection
              </Button>
            ) : confirmArchive ? (
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="danger"
                  onClick={handleArchive}
                  isLoading={isStatusPending}
                >
                  Yes, archive
                </Button>
                <Button type="button" variant="secondary" onClick={() => setConfirmArchive(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button type="button" variant="secondary" onClick={() => setConfirmArchive(true)}>
                Archive collection
              </Button>
            )}
          </CardContent>
        </Card>
      ) : null}
    </form>
  );
}
