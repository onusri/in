"use client";

import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, useActionState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Drawer } from "@/components/ui/drawer";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
  deleteAddressAction,
  saveAddressAction,
  setDefaultAddressAction,
  type AddressFormState,
} from "../address-actions";
import type { AddressData } from "../address-types";

const initialState: AddressFormState = { status: "idle" };
// Mirrors MAX_ADDRESSES in address-service (which imports the server-only db
// client, so the value is duplicated here for the UI limit instead).
const MAX_SAVED_ADDRESSES = 10;

// 28 states + 8 union territories, for the state datalist suggestions.
const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
  "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

/** Strip spaces, dashes, and a leading +91/91/0 so pasted numbers validate. */
function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (/^91\d{10}$/.test(digits)) return digits.slice(2);
  if (/^0\d{10}$/.test(digits)) return digits.slice(1);
  return digits;
}

function readFormSnapshot(form: HTMLFormElement | null): string {
  if (!form) return "";
  return JSON.stringify(Object.fromEntries(new FormData(form).entries()));
}

export function AddressManager({ addresses }: { addresses: AddressData[] }) {
  const [editing, setEditing] = useState<AddressData | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const atLimit = addresses.length >= MAX_SAVED_ADDRESSES;

  function openNew() {
    if (atLimit) return;
    setEditing(null);
    setFormKey((key) => key + 1);
    setDrawerOpen(true);
  }

  function openEdit(address: AddressData) {
    setEditing(address);
    setFormKey((key) => key + 1);
    setConfirmDeleteId(null);
    setDrawerOpen(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Saved</p>
          <h2 className="mt-1 font-display text-2xl text-ink">Addresses</h2>
          <p className="mt-1 text-sm text-muted">
            {addresses.length} of {MAX_SAVED_ADDRESSES} saved
          </p>
        </div>
        <Button type="button" onClick={openNew} disabled={atLimit} title={atLimit ? `You can save up to ${MAX_SAVED_ADDRESSES} addresses` : undefined}>
          Add address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center">
          <MapPin aria-hidden="true" className="mx-auto size-6 text-muted" />
          <p className="mt-3 font-display text-xl text-ink">No saved addresses</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Add one to speed up checkout — it will be prefilled for you.
          </p>
          <div className="mt-4 flex justify-center">
            <Button type="button" onClick={openNew}>
              Add your first address
            </Button>
          </div>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <li
              key={address.id}
              className="flex flex-col rounded-lg border border-border bg-surface p-5 text-sm"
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

              {confirmDeleteId === address.id ? (
                <div className="mt-3 rounded-md bg-bg p-3" role="alert">
                  <p className="text-sm text-ink">Delete this address?</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <ConfirmDeleteButton id={address.id} onDone={() => setConfirmDeleteId(null)} />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      Keep
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => openEdit(address)}
                    className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    Edit
                  </button>
                  {!address.isDefault ? (
                    <MakeDefaultButton id={address.id} />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(address.id)}
                    className="inline-flex min-h-11 items-center text-danger underline underline-offset-2 hover:text-danger-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <AddressDrawer
        key={`${editing?.id ?? "new"}-${formKey}`}
        open={drawerOpen}
        address={editing}
        makeDefault={addresses.length === 0}
        onClose={() => {
          setDrawerOpen(false);
          setEditing(null);
        }}
      />
    </div>
  );
}

function MakeDefaultButton({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function makeDefault() {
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
    <>
      <button
        type="button"
        onClick={makeDefault}
        disabled={isPending}
        className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50"
      >
        Set default
      </button>
      {error ? (
        <p className="w-full text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );
}

function ConfirmDeleteButton({ id, onDone }: { id: string; onDone: () => void }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function remove() {
    setError(null);
    startTransition(async () => {
      const result = await deleteAddressAction({ id });
      if (!result.ok) {
        setError("Could not delete the address.");
        return;
      }
      onDone();
      router.refresh();
    });
  }

  return (
    <>
      <Button type="button" variant="danger" size="sm" isLoading={isPending} onClick={remove}>
        Delete address
      </Button>
      {error ? (
        <p className="w-full text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );
}

/**
 * Address editor in a right-side drawer (full-screen on mobile). Tracks
 * unsaved changes: closing with edits shows an inline discard confirmation
 * instead of losing data, and Save stays disabled until something changes.
 */
function AddressDrawer({
  open,
  address,
  makeDefault,
  onClose,
}: {
  open: boolean;
  address: AddressData | null;
  makeDefault: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [state, baseAction, isPending] = useActionState(saveAddressAction, initialState);
  const [dirty, setDirty] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const initialSnapshot = useRef<string | null>(null);

  // Normalise the phone before validation so pasted "+91 ..." numbers just work.
  // Single-arg form action: normalises, then dispatches into useActionState.
  function submitWithNormalizedPhone(formData: FormData) {
    const normalised = new FormData();
    formData.forEach((value, key) => normalised.append(key, value));
    normalised.set("phone", normalizeIndianMobile(String(formData.get("phone") ?? "")));
    baseAction(normalised);
  }

  useEffect(() => {
    if (state.status === "success") {
      router.refresh();
      onClose();
    }
  }, [state, router, onClose]);

  function handleChange() {
    if (initialSnapshot.current === null) {
      initialSnapshot.current = readFormSnapshot(formRef.current);
    }
    setDirty(readFormSnapshot(formRef.current) !== initialSnapshot.current);
  }

  function requestClose() {
    if (dirty && !confirmDiscard) {
      setConfirmDiscard(true);
      return;
    }
    onClose();
  }

  function fieldError(name: string): string | undefined {
    return state.fieldErrors?.[name]?.[0];
  }

  return (
    <Drawer
      open={open}
      onRequestClose={requestClose}
      eyebrow={address ? "Edit address" : "New address"}
      title={address ? "Update delivery details" : "Add a delivery address"}
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" onClick={requestClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="address-form"
            isLoading={isPending}
            disabled={isPending || !dirty}
          >
            {address ? "Save changes" : "Add address"}
          </Button>
        </div>
      }
    >
      {confirmDiscard ? (
        <div className="mb-4 rounded-md border border-warning/40 bg-surface p-4" role="alert">
          <p className="text-sm font-medium text-ink">Discard unsaved changes?</p>
          <p className="mt-1 text-sm text-muted">
            Your edits will be lost if you close now.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" variant="danger" size="sm" onClick={onClose}>
              Discard changes
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => setConfirmDiscard(false)}>
              Keep editing
            </Button>
          </div>
        </div>
      ) : null}

      <form
        id="address-form"
        ref={formRef}
        action={submitWithNormalizedPhone}
        onChange={handleChange}
        className="space-y-4"
      >
        {address ? <input type="hidden" name="addressId" value={address.id} /> : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="name" required error={fieldError("name")}>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              maxLength={80}
              defaultValue={address?.name ?? ""}
              required
              aria-invalid={Boolean(fieldError("name"))}
              aria-describedby={fieldError("name") ? "name-error" : undefined}
            />
          </Field>
          <Field label="Phone" name="phone" required error={fieldError("phone")} hint="10-digit mobile number starting with 6–9">
            <div className="flex">
              <span
                aria-hidden="true"
                className="inline-flex h-11 shrink-0 items-center rounded-l-md border border-r-0 border-border bg-surface-hover px-3 text-sm text-muted"
              >
                +91
              </span>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="numeric"
                defaultValue={address?.phone ?? ""}
                required
                aria-invalid={Boolean(fieldError("phone"))}
                aria-describedby={fieldError("phone") ? "phone-error" : "phone-hint"}
                className="rounded-l-none"
              />
            </div>
          </Field>
          <Field label="Address" name="line1" required error={fieldError("line1")} className="sm:col-span-2">
            <Input
              id="line1"
              name="line1"
              autoComplete="street-address"
              maxLength={120}
              defaultValue={address?.line1 ?? ""}
              required
              aria-invalid={Boolean(fieldError("line1"))}
              aria-describedby={fieldError("line1") ? "line1-error" : undefined}
            />
          </Field>
          <Field label="Apartment, landmark" name="line2" error={fieldError("line2")} className="sm:col-span-2">
            <Input
              id="line2"
              name="line2"
              autoComplete="off"
              maxLength={120}
              defaultValue={address?.line2 ?? ""}
              aria-invalid={Boolean(fieldError("line2"))}
              aria-describedby={fieldError("line2") ? "line2-error" : undefined}
            />
          </Field>
          <Field label="City" name="city" required error={fieldError("city")}>
            <Input
              id="city"
              name="city"
              autoComplete="address-level2"
              maxLength={60}
              defaultValue={address?.city ?? ""}
              required
              aria-invalid={Boolean(fieldError("city"))}
              aria-describedby={fieldError("city") ? "city-error" : undefined}
            />
          </Field>
          <Field label="State" name="state" required error={fieldError("state")}>
            <Input
              id="state"
              name="state"
              autoComplete="address-level1"
              maxLength={60}
              defaultValue={address?.state ?? ""}
              list="indian-states"
              required
              aria-invalid={Boolean(fieldError("state"))}
              aria-describedby={fieldError("state") ? "state-error" : undefined}
            />
            <datalist id="indian-states">
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state} />
              ))}
            </datalist>
          </Field>
          <Field label="Pincode" name="pincode" required error={fieldError("pincode")} hint="6-digit delivery pincode">
            <Input
              id="pincode"
              name="pincode"
              autoComplete="postal-code"
              inputMode="numeric"
              maxLength={6}
              defaultValue={address?.pincode ?? ""}
              required
                aria-invalid={Boolean(fieldError("pincode"))}
                aria-describedby={fieldError("pincode") ? "pincode-error" : "pincode-hint"}
            />
          </Field>
          <Field label="Country" name="country" marker="none">
            <Input id="country" name="country" value="India" readOnly aria-readonly="true" />
          </Field>
        </div>

        <Checkbox
          name="isDefault"
          defaultChecked={address?.isDefault ?? makeDefault}
          label="Set as default address"
          hint="Default addresses are prefilled at checkout."
        />

        {state.status === "error" && state.message ? (
          <p className="text-sm text-danger" role="alert">
            {state.message}
          </p>
        ) : null}

        {state.status === "success" && state.message ? (
          <p className="text-sm text-muted" role="status">
            {state.message}
          </p>
        ) : null}
      </form>
    </Drawer>
  );
}
