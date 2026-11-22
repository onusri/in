"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, useActionState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  deleteAddressAction,
  saveAddressAction,
  setDefaultAddressAction,
  type AddressFormState,
} from "../address-actions";
import type { AddressData } from "../address-types";

const initialState: AddressFormState = { status: "idle" };

export function AddressManager({ addresses }: { addresses: AddressData[] }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<AddressData | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function openNew() {
    setEditing(null);
    setError(null);
    setShowForm(true);
  }

  function openEdit(address: AddressData) {
    setEditing(address);
    setError(null);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditing(null);
  }

  function remove(id: string) {
    if (!window.confirm("Delete this address?")) return;
    setError(null);
    startTransition(async () => {
      const result = await deleteAddressAction({ id });
      if (!result.ok) {
        setError("Could not delete the address.");
        return;
      }
      router.refresh();
    });
  }

  function makeDefault(id: string) {
    setError(null);
    startTransition(async () => {
      const result = await setDefaultAddressAction({ id });
      if (!result.ok) {
        setError("Could not set the default address.");
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Saved</p>
          <h2 className="font-display text-2xl text-ink">Addresses</h2>
          <p className="text-sm text-muted">{addresses.length} of 10 saved</p>
        </div>
        <Button type="button" onClick={openNew}>
          Add address
        </Button>
      </div>

      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}

      {showForm ? (
        <AddressForm
          key={editing?.id ?? "new"}
          address={editing}
          makeDefault={addresses.length === 0}
          onSaved={closeForm}
          onCancel={closeForm}
        />
      ) : null}

      {addresses.length === 0 && !showForm ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <p className="font-display text-xl text-ink">No saved addresses</p>
          <p className="mt-2 text-sm text-muted">
            Add one to speed up checkout — it will be prefilled for you.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="rounded-lg border border-border bg-surface p-5 text-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-ink">{address.name}</p>
                  <p className="text-muted">{address.phone}</p>
                </div>
                {address.isDefault ? <Badge variant="neutral">Default</Badge> : null}
              </div>
              <p className="mt-2 text-muted">
                {[address.line1, address.line2, address.city, address.state, address.pincode]
                  .filter(Boolean)
                  .join(", ")}
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => openEdit(address)}
                  disabled={isPending}
                  className="underline disabled:opacity-50"
                >
                  Edit
                </button>
                {!address.isDefault ? (
                  <button
                    type="button"
                    onClick={() => makeDefault(address.id)}
                    disabled={isPending}
                    className="underline disabled:opacity-50"
                  >
                    Set default
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => remove(address.id)}
                  disabled={isPending}
                  className="text-danger underline disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AddressForm({
  address,
  makeDefault,
  onSaved,
  onCancel,
}: {
  address: AddressData | null;
  makeDefault: boolean;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveAddressAction, initialState);
  const handled = useRef(false);

  useEffect(() => {
    if (state.status === "success" && !handled.current) {
      handled.current = true;
      router.refresh();
      onSaved();
    }
  }, [state, router, onSaved]);

  function fieldError(name: string): string | undefined {
    return state.fieldErrors?.[name]?.[0];
  }

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-lg border border-border bg-surface p-5"
    >
      {address ? <input type="hidden" name="addressId" value={address.id} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          defaultValue={address?.name ?? ""}
          error={fieldError("name")}
        />
        <Field
          label="Phone"
          name="phone"
          defaultValue={address?.phone ?? ""}
          error={fieldError("phone")}
          inputMode="numeric"
        />
        <Field
          label="Address"
          name="line1"
          defaultValue={address?.line1 ?? ""}
          error={fieldError("line1")}
          className="sm:col-span-2"
        />
        <Field
          label="Apartment, landmark (optional)"
          name="line2"
          defaultValue={address?.line2 ?? ""}
          className="sm:col-span-2"
        />
        <Field
          label="City"
          name="city"
          defaultValue={address?.city ?? ""}
          error={fieldError("city")}
        />
        <Field
          label="State"
          name="state"
          defaultValue={address?.state ?? ""}
          error={fieldError("state")}
        />
        <Field
          label="Pincode"
          name="pincode"
          defaultValue={address?.pincode ?? ""}
          error={fieldError("pincode")}
          inputMode="numeric"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" name="isDefault" defaultChecked={address?.isDefault ?? makeDefault} />
        Set as default address
      </label>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" isLoading={isPending}>
          {address ? "Save changes" : "Add address"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  error,
  className,
  inputMode,
}: {
  label: string;
  name: string;
  defaultValue: string;
  error?: string;
  className?: string;
  inputMode?: "numeric" | "text";
}) {
  return (
    <div className={`space-y-2 ${className ?? ""}`}>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        inputMode={inputMode}
        required={name !== "line2"}
      />
      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
