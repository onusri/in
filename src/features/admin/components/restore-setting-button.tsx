"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import { revertSettingAction } from "../settings-actions";

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "Only the owner can restore settings.",
  AUDIT_NOT_FOUND: "That audit entry no longer exists.",
  INVALID_SETTING: "That value can no longer be restored.",
  INVALID_INPUT: "Could not restore that value.",
};

export function RestoreSettingButton({ auditId, label }: { auditId: string; label: string }) {
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function restore() {
    setError(null);
    startTransition(async () => {
      try {
        const result = await revertSettingAction({ auditId });
        if (!result.ok) {
          setError(errorMessages[result.error] ?? "Could not restore that value.");
          return;
        }

        setConfirm(false);
        router.refresh();
      } catch {
        setError("Could not restore that value.");
      }
    });
  }

  if (!confirm) {
    return (
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => setConfirm(true)}
        aria-label={`Restore previous value for ${label}`}
      >
        Restore
      </Button>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={restore} isLoading={isPending}>
          Confirm
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setConfirm(false)}>
          Cancel
        </Button>
      </div>
      {error ? (
        <p className="text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
