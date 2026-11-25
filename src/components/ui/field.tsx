import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Label } from "./label";

/**
 * Shared form field wrapper (`D-151`): label above the control, red-asterisk
 * required marker (mirrored by the native `required` attribute for assistive
 * tech), optional hint *below* the control so helper text never shifts sibling
 * inputs out of alignment, and an inline error slot. Pair with `id={name}` on
 * the control and `aria-invalid` / `aria-describedby` pointing at the generated
 * hint/error ids.
 */
export function Field({
  label,
  name,
  required = false,
  marker,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  name: string;
  required?: boolean;
  /** Marker override. Defaults to required ? "required" : "optional". Use "none" for fixed read-only values. */
  marker?: "required" | "optional" | "none";
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const resolvedMarker = marker ?? (required ? "required" : "optional");

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name}>
        {label}
        {resolvedMarker === "required" ? (
          <>
            <span aria-hidden="true" className="text-accent">
              {" *"}
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : resolvedMarker === "optional" ? (
          <span className="font-normal text-muted"> (optional)</span>
        ) : null}
      </Label>
      {children}
      {hint ? (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
