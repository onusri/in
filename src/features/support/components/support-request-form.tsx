"use client";

import Link from "next/link";
import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import {
  createSupportTicketAction,
  type SupportFormState,
} from "../support-actions";
import { supportCategoryLabels } from "../support-status";

const initialState: SupportFormState = { status: "idle" };

const categories = Object.entries(supportCategoryLabels) as [
  keyof typeof supportCategoryLabels,
  string,
][];

export type SupportOrderOption = {
  id: string;
  label: string;
};

export function SupportRequestForm({
  signedIn,
  profileName,
  contactLine,
  orders,
}: {
  signedIn: boolean;
  profileName: string | null;
  contactLine: string | null;
  orders: SupportOrderOption[];
}) {
  const [state, formAction, isPending] = useActionState(
    createSupportTicketAction,
    initialState,
  );

  function fieldError(name: string): string | undefined {
    return state.fieldErrors?.[name]?.[0];
  }

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-lg border border-border bg-surface p-6 sm:p-8"
    >
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">New request</p>
        <h2 className="mt-1 font-display text-2xl text-ink">Tell us what happened</h2>
        <p className="mt-1 text-sm text-muted">
          Share the order or piece, what went wrong, and how we can reach you.
        </p>
      </div>

      <section aria-labelledby="support-your-details" className="space-y-4">
        <h3
          id="support-your-details"
          className="border-t border-border pt-5 text-xs font-medium tracking-widest text-muted uppercase"
        >
          Your details
        </h3>

        <Field
          label="Full name"
          name="contactName"
          required
          error={fieldError("contactName")}
        >
          <Input
            id="contactName"
            name="contactName"
            autoComplete="name"
            maxLength={80}
            required
            defaultValue={profileName ?? ""}
            aria-invalid={Boolean(fieldError("contactName"))}
            aria-describedby={fieldError("contactName") ? "contactName-error" : undefined}
          />
        </Field>

        {signedIn ? (
          <p className="rounded-md border border-border bg-bg px-4 py-2.5 text-sm text-muted">
            We will reply to {contactLine ?? "your account contact"}. Change it in{" "}
            <Link
              href="/account/profile"
              className="rounded-sm text-accent underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              your profile
            </Link>
            .
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Email"
              name="contactEmail"
              marker="optional"
              hint="Add at least one contact method."
              error={fieldError("contactEmail")}
            >
              <Input
                id="contactEmail"
                name="contactEmail"
                type="email"
                autoComplete="email"
                maxLength={254}
                aria-invalid={Boolean(fieldError("contactEmail"))}
                aria-describedby={
                  fieldError("contactEmail") ? "contactEmail-error" : "contactEmail-hint"
                }
              />
            </Field>

            <Field
              label="Phone"
              name="contactPhone"
              marker="optional"
              hint="10-digit mobile number."
              error={fieldError("contactPhone")}
            >
              <Input
                id="contactPhone"
                name="contactPhone"
                type="tel"
                autoComplete="tel"
                inputMode="numeric"
                maxLength={20}
                aria-invalid={Boolean(fieldError("contactPhone"))}
                aria-describedby={
                  fieldError("contactPhone") ? "contactPhone-error" : "contactPhone-hint"
                }
              />
            </Field>
          </div>
        )}
      </section>

      <section aria-labelledby="support-request-details" className="space-y-4">
        <h3
          id="support-request-details"
          className="border-t border-border pt-5 text-xs font-medium tracking-widest text-muted uppercase"
        >
          Request details
        </h3>

        <div className={orders.length > 0 ? "grid gap-4 sm:grid-cols-2" : undefined}>
          <Field
            label="Topic"
            name="category"
            required
            hint="Choose the closest match."
            error={fieldError("category")}
          >
            <Select
              id="category"
              name="category"
              required
              defaultValue="ORDER_DELIVERY"
              containerClassName="w-full"
              aria-invalid={Boolean(fieldError("category"))}
              aria-describedby={fieldError("category") ? "category-error" : "category-hint"}
            >
              {categories.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>

          {orders.length > 0 ? (
            <Field label="Related order" name="orderId" marker="optional">
              <Select id="orderId" name="orderId" defaultValue="" containerClassName="w-full">
                <option value="">No order linked</option>
                {orders.map((order) => (
                  <option key={order.id} value={order.id}>
                    {order.label}
                  </option>
                ))}
              </Select>
            </Field>
          ) : null}
        </div>

        <Field label="Subject" name="subject" required error={fieldError("subject")}>
          <Input
            id="subject"
            name="subject"
            maxLength={120}
            required
            placeholder="For example: Tracking has not updated"
            aria-invalid={Boolean(fieldError("subject"))}
            aria-describedby={fieldError("subject") ? "subject-error" : undefined}
          />
        </Field>

        <Field
          label="What happened?"
          name="message"
          required
          hint="Do not share card, UPI, OTP, or bank details."
          error={fieldError("message")}
        >
          <Textarea
            id="message"
            name="message"
            rows={6}
            maxLength={5000}
            required
            placeholder="Tell us what you need help with."
            aria-invalid={Boolean(fieldError("message"))}
            aria-describedby={fieldError("message") ? "message-error" : "message-hint"}
          />
        </Field>
      </section>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="space-y-3 border-t border-border pt-5">
        <Button
          type="submit"
          size="lg"
          isLoading={isPending}
          disabled={isPending}
          className="w-full sm:w-auto"
        >
          Send request
        </Button>
        <p className="text-xs text-muted">
          By sending this request you agree to our{" "}
          <Link
            href="/privacy"
            className="rounded-sm text-accent underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
