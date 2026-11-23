"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import type { AdminCategoryOption } from "../product-types";
import type { AdminSizeGuideEditorData, AdminSizeGuideFormPayload } from "../size-guide-types";
import { deleteSizeGuideAction, saveSizeGuideAction } from "../size-guides-actions";
import { hasDuplicateColumns } from "../lib/size-guide-input";

type FieldName = "name" | "categoryId" | "unit" | "notes";

type FieldErrors = Partial<Record<FieldName, string>>;

type FormState = AdminSizeGuideFormPayload;

const MAX_COLUMNS = 8;
const MAX_ROWS = 30;

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "You don't have permission to edit size guides.",
  INVALID_INPUT: "Please check all fields.",
  SIZE_GUIDE_NOT_FOUND: "Size guide not found.",
  CATEGORY_NOT_FOUND: "Choose a valid category.",
  CATEGORY_GUIDE_EXISTS: "That category already has a size guide. Edit the existing guide instead.",
  DUPLICATE_COLUMN: "Column names must be unique.",
  INVALID_ROW: "Every row needs one value per column.",
  EMPTY_ROW: "Fill every row or remove it.",
  SAVE_FAILED: "Could not save the size guide. Please try again.",
};

const fallbackError = "Could not save the size guide. Please try again.";

function toFormState(initial?: AdminSizeGuideEditorData): FormState {
  if (initial) {
    return {
      name: initial.name,
      categoryId: initial.categoryId,
      unit: initial.unit,
      notes: initial.notes,
      columns: [...initial.columns],
      rows: initial.rows.map((row) => [...row]),
    };
  }

  return {
    name: "",
    categoryId: "",
    unit: "IN",
    notes: "",
    columns: ["size"],
    rows: [[""]],
  };
}

function validate(values: FormState): { errors: FieldErrors; gridError: string | null } {
  const errors: FieldErrors = {};
  const name = values.name.trim();

  if (name.length < 2) {
    errors.name = "Enter a guide name (2-80 characters).";
  } else if (name.length > 80) {
    errors.name = "Keep the name to 80 characters or fewer.";
  }

  if (!values.categoryId) errors.categoryId = "Choose a category.";

  const unit = values.unit.trim();
  if (!unit) errors.unit = "Enter the measurement unit.";
  else if (unit.length > 10) errors.unit = "Keep the unit to 10 characters or fewer.";

  if (values.notes.trim().length > 500) {
    errors.notes = "Keep the notes to 500 characters or fewer.";
  }

  const columns = values.columns.map((column) => column.trim());
  const rows = values.rows.map((row) => row.map((value) => value.trim()));
  let gridError: string | null = null;

  if (columns.length < 1 || columns.length > MAX_COLUMNS) {
    gridError = `Add 1 to ${MAX_COLUMNS} columns.`;
  } else if (columns.some((column) => !column)) {
    gridError = "Give every column a name.";
  } else if (columns.some((column) => column.length > 30)) {
    gridError = "Keep column names to 30 characters or fewer.";
  } else if (hasDuplicateColumns(columns)) {
    gridError = "Column names must be unique.";
  } else if (rows.length < 1 || rows.length > MAX_ROWS) {
    gridError = `Add 1 to ${MAX_ROWS} rows.`;
  } else if (rows.some((row) => row.length !== columns.length)) {
    gridError = "Every row needs one value per column.";
  } else if (rows.some((row) => row.some((value) => value.length > 40))) {
    gridError = "Keep each value to 40 characters or fewer.";
  } else if (rows.some((row) => row.every((value) => !value))) {
    gridError = "Fill every row or remove it.";
  }

  return { errors, gridError };
}

export function SizeGuideForm({
  initial,
  categories,
}: {
  initial?: AdminSizeGuideEditorData;
  categories: AdminCategoryOption[];
}) {
  const router = useRouter();
  const summaryRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(() => toFormState(initial));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [gridError, setGridError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const isEdit = Boolean(initial);
  const errorEntries = Object.entries(errors) as [FieldName, string][];
  const hasErrors = errorEntries.length > 0 || Boolean(gridError) || Boolean(formError);
  const categoryKnown = categories.some((category) => category.id === form.categoryId);
  const unitKnown = form.unit === "IN" || form.unit === "CM";

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function updateColumn(index: number, value: string) {
    setForm((previous) => ({
      ...previous,
      columns: previous.columns.map((column, columnIndex) =>
        columnIndex === index ? value : column,
      ),
    }));
  }

  function addColumn() {
    if (form.columns.length >= MAX_COLUMNS) return;
    setForm((previous) => ({
      ...previous,
      columns: [...previous.columns, ""],
      rows: previous.rows.map((row) => [...row, ""]),
    }));
  }

  function removeColumn(index: number) {
    setForm((previous) =>
      previous.columns.length <= 1
        ? previous
        : {
            ...previous,
            columns: previous.columns.filter((_, columnIndex) => columnIndex !== index),
            rows: previous.rows.map((row) => row.filter((_, cellIndex) => cellIndex !== index)),
          },
    );
  }

  function updateCell(rowIndex: number, columnIndex: number, value: string) {
    setForm((previous) => ({
      ...previous,
      rows: previous.rows.map((row, currentRow) =>
        currentRow === rowIndex
          ? row.map((cell, currentColumn) => (currentColumn === columnIndex ? value : cell))
          : row,
      ),
    }));
  }

  function addRow() {
    if (form.rows.length >= MAX_ROWS) return;
    setForm((previous) => ({
      ...previous,
      rows: [...previous.rows, previous.columns.map(() => "")],
    }));
  }

  function removeRow(index: number) {
    setForm((previous) =>
      previous.rows.length <= 1
        ? previous
        : { ...previous, rows: previous.rows.filter((_, rowIndex) => rowIndex !== index) },
    );
  }

  function focusSummary() {
    window.requestAnimationFrame(() => summaryRef.current?.focus());
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setMessage(null);

    const next = validate(form);
    setErrors(next.errors);
    setGridError(next.gridError);
    if (Object.keys(next.errors).length > 0 || next.gridError) {
      focusSummary();
      return;
    }

    startSaving(async () => {
      try {
        const result = await saveSizeGuideAction({ id: initial?.id, values: form });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        if (initial) {
          setMessage("Size guide saved.");
          router.refresh();
          return;
        }

        router.push(`/admin/size-guides/${result.sizeGuideId}`);
      } catch {
        setFormError(fallbackError);
        focusSummary();
      }
    });
  }

  function handleDelete() {
    if (!initial) return;
    setFormError(null);
    setMessage(null);

    startDeleting(async () => {
      try {
        const result = await deleteSizeGuideAction({ id: initial.id });
        if (!result.ok) {
          setFormError(errorMessages[result.error] ?? fallbackError);
          focusSummary();
          return;
        }

        router.push("/admin/size-guides");
        router.refresh();
      } catch {
        setFormError(fallbackError);
        focusSummary();
      }
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Catalogue</p>
          <h1 className="font-display text-h1 text-ink">
            {isEdit ? "Edit size guide" : "New size guide"}
          </h1>
          <p className="text-sm text-muted">
            One guide per category. Product pages show the guide for their category.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/size-guides"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Cancel
          </Link>
          <Button type="submit" isLoading={isSaving}>
            Save size guide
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
          {errorEntries.length > 0 || gridError ? (
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {errorEntries.map(([field, fieldMessage]) => (
                <li key={field}>
                  <a href={`#${field}`} className="underline">
                    {fieldMessage}
                  </a>
                </li>
              ))}
              {gridError ? (
                <li>
                  <a href="#measurements" className="underline">
                    {gridError}
                  </a>
                </li>
              ) : null}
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
              maxLength={80}
              placeholder="Bangle size guide"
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
            <Label htmlFor="categoryId">Category</Label>
            <Select
              id="categoryId"
              value={form.categoryId}
              onChange={(event) => setField("categoryId", event.target.value)}
              aria-invalid={errors.categoryId ? true : undefined}
              aria-describedby={errors.categoryId ? "categoryId-error" : undefined}
            >
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
              {form.categoryId && !categoryKnown ? (
                <option value={form.categoryId}>
                  {initial?.categoryName || "Unknown category"} (unavailable)
                </option>
              ) : null}
            </Select>
            {errors.categoryId ? (
              <p id="categoryId-error" className="text-xs text-danger">
                {errors.categoryId}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">Measurement unit</Label>
            <Select
              id="unit"
              value={form.unit}
              onChange={(event) => setField("unit", event.target.value)}
              aria-invalid={errors.unit ? true : undefined}
              aria-describedby={errors.unit ? "unit-error" : "unit-help"}
            >
              <option value="IN">IN</option>
              <option value="CM">CM</option>
              {!unitKnown && form.unit ? <option value={form.unit}>{form.unit}</option> : null}
            </Select>
            {errors.unit ? (
              <p id="unit-error" className="text-xs text-danger">
                {errors.unit}
              </p>
            ) : (
              <p id="unit-help" className="text-xs text-muted">
                Shown above the size table.
              </p>
            )}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={form.notes}
              onChange={(event) => setField("notes", event.target.value)}
              rows={3}
              maxLength={500}
              aria-invalid={errors.notes ? true : undefined}
              aria-describedby={errors.notes ? "notes-error" : undefined}
            />
            {errors.notes ? (
              <p id="notes-error" className="text-xs text-danger">
                {errors.notes}
              </p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>Measurements</CardTitle>
              <p className="text-xs text-muted">
                Columns are measurement labels; each row is one size.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={addColumn}
                disabled={form.columns.length >= MAX_COLUMNS}
              >
                Add column
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={addRow}
                disabled={form.rows.length >= MAX_ROWS}
              >
                Add row
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div
            id="measurements"
            tabIndex={-1}
            className="overflow-x-auto rounded-md border border-border"
          >
            <table className="w-full min-w-max text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="w-10 p-2">
                    <span className="sr-only">Row</span>
                  </th>
                  {form.columns.map((column, index) => (
                    <th key={index} scope="col" className="p-2">
                      <div className="flex items-center gap-1">
                        <Input
                          aria-label={`Column ${index + 1} name`}
                          value={column}
                          onChange={(event) => updateColumn(index, event.target.value)}
                          maxLength={30}
                          placeholder="e.g. size"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="shrink-0 px-2"
                          onClick={() => removeColumn(index)}
                          disabled={form.columns.length <= 1}
                          aria-label={`Remove column ${index + 1}`}
                        >
                          <X className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </th>
                  ))}
                  <th scope="col" className="w-12 p-2">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {form.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-border/60 last:border-0">
                    <td className="p-2 text-xs text-muted">{rowIndex + 1}</td>
                    {form.columns.map((column, columnIndex) => (
                      <td key={columnIndex} className="p-2">
                        <Input
                          aria-label={`${column || `Column ${columnIndex + 1}`} for row ${rowIndex + 1}`}
                          value={row[columnIndex] ?? ""}
                          onChange={(event) =>
                            updateCell(rowIndex, columnIndex, event.target.value)
                          }
                          maxLength={40}
                        />
                      </td>
                    ))}
                    <td className="p-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="px-2"
                        onClick={() => removeRow(rowIndex)}
                        disabled={form.rows.length <= 1}
                        aria-label={`Remove row ${rowIndex + 1}`}
                      >
                        <X className="size-4" aria-hidden="true" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {gridError ? (
            <p className="text-xs text-danger">{gridError}</p>
          ) : (
            <p className="text-xs text-muted">
              Up to {MAX_COLUMNS} columns and {MAX_ROWS} rows. Leave a cell blank if it does not
              apply; every row needs at least one value.
            </p>
          )}
        </CardContent>
      </Card>

      {initial ? (
        <Card>
          <CardHeader>
            <CardTitle>Delete size guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted">
              Deleting removes this guide from every product in{" "}
              {initial.categoryName || "its category"}. This cannot be undone.
            </p>
            {confirmDelete ? (
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="danger"
                  onClick={handleDelete}
                  isLoading={isDeleting}
                >
                  Yes, delete
                </Button>
                <Button type="button" variant="secondary" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button type="button" variant="secondary" onClick={() => setConfirmDelete(true)}>
                Delete size guide
              </Button>
            )}
          </CardContent>
        </Card>
      ) : null}
    </form>
  );
}
