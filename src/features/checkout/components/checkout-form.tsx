"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState, useTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AddressData } from "@/features/accounts/address-types";
import type { CartData } from "@/features/cart/queries";
import { formatInr } from "@/lib/money";

import {
  getCheckoutQuote,
  placeOrderAction,
  type PlaceOrderState,
} from "../actions";
import type { CheckoutQuote } from "../service";

const initialState: PlaceOrderState = { status: "idle" };

function quoteErrorMessage(error: string): string {
  switch (error) {
    case "INVALID_PINCODE":
      return "Enter a valid 6-digit pincode.";
    case "NOT_SERVICEABLE":
      return "We don't deliver to this pincode yet.";
    case "OUT_OF_STOCK":
      return "An item in your cart is out of stock.";
    case "EMPTY_CART":
      return "Your cart is empty.";
    case "COD_UNAVAILABLE":
      return "Cash on Delivery isn't available for this order.";
    default:
      return "Could not calculate shipping. Please try again.";
  }
}

export function CheckoutForm({
  cart,
  addresses,
  checkoutKey,
  defaults,
}: {
  cart: CartData;
  addresses: AddressData[];
  checkoutKey: string;
  defaults: { name: string; email: string; phone: string };
}) {
  const [state, formAction, isPending] = useActionState(placeOrderAction, initialState);
  const defaultAddress = addresses.find((address) => address.isDefault) ?? addresses[0] ?? null;
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress?.id ?? "");
  const [form, setForm] = useState({
    name: defaults.name,
    email: defaults.email,
    phone: defaults.phone,
    line1: defaultAddress?.line1 ?? "",
    line2: defaultAddress?.line2 ?? "",
    city: defaultAddress?.city ?? "",
    state: defaultAddress?.state ?? "",
    pincode: defaultAddress?.pincode ?? "",
  });
  const [quote, setQuote] = useState<CheckoutQuote | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [isQuoting, startQuote] = useTransition();

  function update(key: keyof typeof form, value: string) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function fieldError(name: string): string | undefined {
    return state.fieldErrors?.[name]?.[0];
  }

  function selectAddress(id: string) {
    setSelectedAddressId(id);
    setQuote(null);
    setQuoteError(null);

    if (!id) {
      setForm((previous) => ({
        ...previous,
        line1: "",
        line2: "",
        city: "",
        state: "",
        pincode: "",
      }));
      return;
    }

    const address = addresses.find((candidate) => candidate.id === id);
    if (!address) return;

    setForm((previous) => ({
      ...previous,
      name: address.name,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2 ?? "",
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    }));
  }

  function checkPincode() {
    setQuoteError(null);

    if (!/^\d{6}$/.test(form.pincode)) {
      setQuote(null);
      setQuoteError("Enter a valid 6-digit pincode.");
      return;
    }

    startQuote(async () => {
      const result = await getCheckoutQuote({ pincode: form.pincode, paymentMethod: "COD" });
      if (!result.ok) {
        setQuote(null);
        setQuoteError(quoteErrorMessage(result.error));
        return;
      }

      setQuote(result.quote);
      if (!result.quote.codAvailable) {
        setQuoteError("Cash on Delivery isn't available for this order.");
      }
    });
  }

  const submitDisabled =
    isPending || (quote !== null && (!quote.serviceable || !quote.codAvailable));

  return (
    <form action={formAction} className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <input type="hidden" name="checkoutKey" value={checkoutKey} />
      <input type="hidden" name="paymentMethod" value="COD" />

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="font-display text-xl text-ink">Contact</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                autoComplete="name"
                required
                aria-invalid={Boolean(fieldError("name"))}
              />
              {fieldError("name") ? (
                <p className="text-xs text-danger">{fieldError("name")}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                autoComplete="email"
                required
                aria-invalid={Boolean(fieldError("email"))}
              />
              {fieldError("email") ? (
                <p className="text-xs text-danger">{fieldError("email")}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                inputMode="numeric"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                autoComplete="tel"
                required
                aria-invalid={Boolean(fieldError("phone"))}
              />
              {fieldError("phone") ? (
                <p className="text-xs text-danger">{fieldError("phone")}</p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl text-ink">Shipping address</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {addresses.length > 0 ? (
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="savedAddress">Use a saved address</Label>
                <select
                  id="savedAddress"
                  value={selectedAddressId}
                  onChange={(event) => selectAddress(event.target.value)}
                  className="h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink"
                >
                  <option value="">Enter a new address</option>
                  {addresses.map((address) => (
                    <option key={address.id} value={address.id}>
                      {address.name} — {address.line1}, {address.city}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="line1">Address</Label>
              <Input
                id="line1"
                name="line1"
                value={form.line1}
                onChange={(event) => update("line1", event.target.value)}
                autoComplete="address-line1"
                required
                aria-invalid={Boolean(fieldError("line1"))}
              />
              {fieldError("line1") ? (
                <p className="text-xs text-danger">{fieldError("line1")}</p>
              ) : null}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="line2">Apartment, landmark (optional)</Label>
              <Input
                id="line2"
                name="line2"
                value={form.line2}
                onChange={(event) => update("line2", event.target.value)}
                autoComplete="address-line2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                value={form.city}
                onChange={(event) => update("city", event.target.value)}
                autoComplete="address-level2"
                required
                aria-invalid={Boolean(fieldError("city"))}
              />
              {fieldError("city") ? (
                <p className="text-xs text-danger">{fieldError("city")}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                name="state"
                value={form.state}
                onChange={(event) => update("state", event.target.value)}
                autoComplete="address-level1"
                required
                aria-invalid={Boolean(fieldError("state"))}
              />
              {fieldError("state") ? (
                <p className="text-xs text-danger">{fieldError("state")}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="pincode">Pincode</Label>
              <div className="flex gap-2">
                <Input
                  id="pincode"
                  name="pincode"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                  value={form.pincode}
                  onChange={(event) => {
                    update("pincode", event.target.value.replace(/\D/g, "").slice(0, 6));
                    setQuote(null);
                    setQuoteError(null);
                  }}
                  aria-invalid={Boolean(fieldError("pincode") || quoteError)}
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  isLoading={isQuoting}
                  onClick={checkPincode}
                >
                  Check
                </Button>
              </div>
              {fieldError("pincode") ? (
                <p className="text-xs text-danger">{fieldError("pincode")}</p>
              ) : null}
              {quoteError ? <p className="text-xs text-danger">{quoteError}</p> : null}
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl text-ink">Payment</h2>
          <label className="flex cursor-pointer items-start gap-3 rounded-md border border-brand bg-brass-soft/20 p-4">
            <input type="radio" checked readOnly className="mt-1" />
            <span>
              <span className="block font-medium text-ink">Cash on Delivery</span>
              <span className="block text-sm text-muted">
                Pay when it arrives.
                {quote ? ` COD fee ${formatInr(quote.codFeePaise)}.` : ""}
              </span>
            </span>
          </label>
          <label className="flex cursor-not-allowed items-start gap-3 rounded-md border border-border bg-surface p-4 opacity-70">
            <input type="radio" disabled className="mt-1" />
            <span>
              <span className="flex items-center gap-2 font-medium text-ink">
                Razorpay (UPI / cards)
                <Badge variant="neutral">After KYC</Badge>
              </span>
              <span className="block text-sm text-muted">
                Online payment is enabled once Razorpay is connected.
              </span>
            </span>
          </label>
        </section>
      </div>

      <aside className="h-fit space-y-5 rounded-lg border border-border bg-surface p-6 lg:sticky lg:top-28">
        <h2 className="font-display text-xl text-ink">Order summary</h2>

        <div className="space-y-4">
          {cart.lines.map((line) => (
            <div key={line.id} className="flex gap-3">
              <div className="relative aspect-square w-14 shrink-0 overflow-hidden rounded-md bg-brass-soft/20">
                <Image
                  src={line.imageUrl}
                  alt={line.imageAlt}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">{line.title}</p>
                <p className="text-xs text-muted">
                  {line.variantLabel} · Qty {line.quantity}
                </p>
              </div>
              <p className="text-sm text-ink">{formatInr(line.lineTotalPaise)}</p>
            </div>
          ))}
        </div>

        <dl className="space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Subtotal</dt>
            <dd className="text-ink">{formatInr(cart.subtotalPaise)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Shipping</dt>
            <dd className="text-ink">
              {quote
                ? quote.shippingPaise === 0
                  ? "Free"
                  : formatInr(quote.shippingPaise)
                : "Enter pincode"}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">COD fee</dt>
            <dd className="text-ink">{quote ? formatInr(quote.codFeePaise) : "—"}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-semibold">
            <dt className="text-ink">Total</dt>
            <dd className="text-ink">
              {quote ? formatInr(quote.totalPaise) : `${formatInr(cart.subtotalPaise)} + shipping`}
            </dd>
          </div>
        </dl>

        {quote ? (
          <div className="space-y-2 text-xs text-muted">
            <p>
              Included GST ({quote.taxRatePct}%): {formatInr(quote.taxPaise)}
            </p>
            {quote.freeShippingRemainingPaise > 0 ? (
              <p>Add {formatInr(quote.freeShippingRemainingPaise)} more for free shipping.</p>
            ) : null}
          </div>
        ) : null}

        {state.status === "error" && state.message ? (
          <p className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger" role="alert">
            {state.message}
          </p>
        ) : null}

        <Button type="submit" fullWidth size="lg" isLoading={isPending} disabled={submitDisabled}>
          Place COD order
        </Button>

        <p className="text-xs text-muted">
          By placing the order you agree to our{" "}
          <Link href="/terms" className="underline">
            terms
          </Link>{" "}
          and{" "}
          <Link href="/shipping-returns" className="underline">
            returns policy
          </Link>
          .
        </p>
      </aside>
    </form>
  );
}
