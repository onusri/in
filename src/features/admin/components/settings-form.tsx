"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { parsePaiseInput } from "../lib/settings-input";
import { saveSettingsAction } from "../settings-actions";
import type { AdminSettingField, AdminSettingGroup, SettingsFormPayload } from "../settings-types";

type FieldErrors = Record<string, string>;

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "You don't have permission to change these settings.",
  INVALID_INPUT: "Please check the submitted settings.",
  INVALID_SETTING: "One of these values is not valid.",
  FORBIDDEN: "Only the owner can change this setting.",
  SAVE_FAILED: "Could not save settings. Please try again.",
};

const fallbackError = "Could not save settings. Please try again.";

function initialValues(groups: AdminSettingGroup[]): SettingsFormPayload {
  const values: SettingsFormPayload = {};
  for (const group of groups) {
    for (const field of group.fields) values[field.key] = field.value;
  }
  return values;
}

function settingId(key: string): string {
  return `setting-${key.replace(/\./g, "-")}`;
}

function isEditable(field: AdminSettingField, isOwner: boolean): boolean {
  return isOwner || field.permission === "staff";
}

function validate(fields: AdminSettingField[], values: SettingsFormPayload): FieldErrors {
  const errors: FieldErrors = {};

  for (const field of fields) {
    const raw = values[field.key];

    if (field.kind === "paise") {
      if (typeof raw !== "string" || parsePaiseInput(raw) === null) {
        errors[field.key] = "Enter a valid rupee amount.";
      }
      continue;
    }

    if (field.kind === "number") {
      if (typeof raw !== "string" || !raw.trim()) {
        errors[field.key] = "Enter a valid number.";
        continue;
      }

      const number = Number(raw);
      if (!Number.isFinite(number) || number < 0) {
        errors[field.key] = "Enter a valid number.";
      } else if (field.key === "tax.defaultRatePct" && number > 28) {
        errors[field.key] = "GST must be between 0 and 28%.";
      }
      continue;
    }

    if (field.kind === "date" && typeof raw === "string" && raw) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) errors[field.key] = "Enter a valid date.";
    }
  }

  return errors;
}

export function SettingsForm({
  groups,
  isOwner,
}: {
  groups: AdminSettingGroup[];
  isOwner: boolean;
}) {
  const router = useRouter();
  const allFields = groups.flatMap((group) => group.fields);
  const [values, setValues] = useState<SettingsFormPayload>(() => initialValues(groups));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmCod, setConfirmCod] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const summaryRef = useRef<HTMLDivElement>(null);

  const codField = allFields.find((field) => field.key === "cod.enabled");
  const codWasEnabled = codField?.value === true;
  const errorEntries = Object.entries(errors);
  const hasErrors = errorEntries.length > 0 || Boolean(formError);

  function setValue(key: string, value: string | boolean) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function focusSummary() {
    window.requestAnimationFrame(() => summaryRef.current?.focus());
  }

  function submit() {
    startSaving(async () => {
      try {
        const result = await saveSettingsAction({ values });
        if (!result.ok) {
          const errorMessage = errorMessages[result.error] ?? fallbackError;
          if (result.field) {
            setErrors((previous) => ({ ...previous, [result.field as string]: errorMessage }));
          } else {
            setFormError(errorMessage);
          }
          focusSummary();
          return;
        }

        setMessage(result.changed.length > 0 ? "Settings saved." : "No changes to save.");
        router.refresh();
      } catch {
        setFormError(fallbackError);
        focusSummary();
      }
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setMessage(null);

    const nextErrors = validate(allFields, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusSummary();
      return;
    }

    if (codWasEnabled && values["cod.enabled"] === false) {
      setConfirmCod(true);
      return;
    }

    submit();
  }

  function confirmCodDisable() {
    setConfirmCod(false);
    submit();
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      {hasErrors ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger"
        >
          <p className="font-medium">{formError ?? "Check the highlighted settings."}</p>
          {errorEntries.length > 0 ? (
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {errorEntries.map(([key, error]) => (
                <li key={key}>
                  <a href={`#${settingId(key)}`} className="underline">
                    {error}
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

      {groups.map((group) => (
        <Card key={group.group}>
          <CardHeader>
            <CardTitle>{group.title}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {group.fields.map((field) => {
              const editable = isEditable(field, isOwner);
              const id = settingId(field.key);
              const error = errors[field.key];
              const descriptionId = `${id}-help`;
              const errorId = `${id}-error`;
              const describedBy = error ? errorId : field.description ? descriptionId : undefined;
              const wide = field.kind === "boolean" || field.kind === "text";

              return (
                <div key={field.key} className={wide ? "space-y-2 sm:col-span-2" : "space-y-2"}>
                  {field.kind === "boolean" ? (
                    <label className="flex items-start gap-3 rounded-md border border-border p-3 text-sm text-ink">
                      <input
                        id={id}
                        type="checkbox"
                        checked={values[field.key] === true}
                        onChange={(event) => setValue(field.key, event.target.checked)}
                        disabled={!editable}
                        aria-describedby={describedBy}
                        className="mt-0.5 size-4 accent-accent disabled:opacity-50"
                      />
                      <span>
                        <span className="font-medium">{field.label}</span>
                        <span className="ml-2 text-xs text-muted">
                          {field.isDefault ? "Default" : "Custom"}
                        </span>
                        {field.description ? (
                          <span id={descriptionId} className="mt-1 block text-xs text-muted">
                            {field.description}
                          </span>
                        ) : null}
                        {!editable ? (
                          <span className="mt-1 block text-xs text-muted">Owner only.</span>
                        ) : null}
                      </span>
                    </label>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor={id}>{field.label}</Label>
                        <span className="text-xs text-muted">
                          {field.isDefault ? "Default" : "Custom"}
                        </span>
                      </div>

                      {field.kind === "paise" ? (
                        <Input
                          id={id}
                          inputMode="decimal"
                          value={String(values[field.key] ?? "")}
                          onChange={(event) => setValue(field.key, event.target.value)}
                          disabled={!editable}
                          placeholder="e.g. 1999"
                          aria-invalid={error ? true : undefined}
                          aria-describedby={describedBy}
                        />
                      ) : null}

                      {field.kind === "number" ? (
                        <Input
                          id={id}
                          type="number"
                          step="0.01"
                          min={0}
                          max={field.key === "tax.defaultRatePct" ? 28 : undefined}
                          value={String(values[field.key] ?? "")}
                          onChange={(event) => setValue(field.key, event.target.value)}
                          disabled={!editable}
                          aria-invalid={error ? true : undefined}
                          aria-describedby={describedBy}
                        />
                      ) : null}

                      {field.kind === "date" ? (
                        <Input
                          id={id}
                          type="date"
                          value={String(values[field.key] ?? "")}
                          onChange={(event) => setValue(field.key, event.target.value)}
                          disabled={!editable}
                          aria-invalid={error ? true : undefined}
                          aria-describedby={describedBy}
                        />
                      ) : null}

                      {field.kind === "text" ? (
                        <Input
                          id={id}
                          value={String(values[field.key] ?? "")}
                          onChange={(event) => setValue(field.key, event.target.value)}
                          disabled={!editable}
                          aria-invalid={error ? true : undefined}
                          aria-describedby={describedBy}
                        />
                      ) : null}

                      {field.description ? (
                        <p id={descriptionId} className="text-xs text-muted">
                          {field.description}
                        </p>
                      ) : null}
                      {!editable ? <p className="text-xs text-muted">Owner only.</p> : null}
                      {error ? (
                        <p id={errorId} className="text-xs text-danger">
                          {error}
                        </p>
                      ) : null}
                    </>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      ))}

      {confirmCod ? (
        <div
          role="alertdialog"
          aria-label="Disable Cash on Delivery"
          className="space-y-3 rounded-md border border-danger/40 bg-danger/10 p-4"
        >
          <p className="text-sm text-danger">
            Disabling Cash on Delivery removes it from checkout. Orders will need to prepay.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="danger" onClick={confirmCodDisable} isLoading={isSaving}>
              Yes, disable COD
            </Button>
            <Button type="button" variant="secondary" onClick={() => setConfirmCod(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex justify-end">
        <Button type="submit" isLoading={isSaving}>
          Save settings
        </Button>
      </div>
    </form>
  );
}
