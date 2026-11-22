"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { updateOrderStatus, type UpdateOrderInput } from "../orders-actions";

const errorMessages: Record<string, string> = {
  UNAUTHORIZED: "You don't have permission to update orders.",
  INVALID_INPUT: "Please check the shipment details.",
  INVALID_TRANSITION: "That action isn't allowed for the current status.",
  SHIPMENT_REQUIRED: "Enter the courier and AWB number.",
  NOT_FOUND: "Order not found.",
  UPDATE_FAILED: "Could not update the order. Please try again.",
};

const fallbackError = "Could not update the order. Please try again.";

export function OrderActions({ orderId, status }: { orderId: string; status: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [courier, setCourier] = useState("");
  const [awb, setAwb] = useState("");
  const [trackingUrl, setTrackingUrl] = useState("");

  function run(
    action: UpdateOrderInput["action"],
    options?: { confirmText?: string },
  ) {
    if (options?.confirmText && !window.confirm(options.confirmText)) return;

    setError(null);
    setMessage(null);

    startTransition(async () => {
      try {
        const result = await updateOrderStatus({
          orderId,
          action,
          courier,
          awb,
          trackingUrl,
        });

        if (!result.ok) {
          setError(errorMessages[result.error ?? ""] ?? fallbackError);
          return;
        }

        setMessage("Order updated.");
        router.refresh();
      } catch {
        setError(fallbackError);
      }
    });
  }

  return (
    <div className="space-y-4">
      {status === "PENDING" ? (
        <Button type="button" onClick={() => run("confirm")} isLoading={isPending} fullWidth>
          Confirm order
        </Button>
      ) : null}

      {status === "CONFIRMED" ? (
        <Button type="button" onClick={() => run("pack")} isLoading={isPending} fullWidth>
          Mark packed
        </Button>
      ) : null}

      {status === "PACKED" ? (
        <div className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="courier">Courier</Label>
            <Input
              id="courier"
              value={courier}
              onChange={(event) => setCourier(event.target.value)}
              placeholder="Shiprocket / Delhivery"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="awb">AWB / tracking number</Label>
            <Input
              id="awb"
              value={awb}
              onChange={(event) => setAwb(event.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="trackingUrl">Tracking link (optional)</Label>
            <Input
              id="trackingUrl"
              value={trackingUrl}
              onChange={(event) => setTrackingUrl(event.target.value)}
              placeholder="https://"
            />
          </div>
          <Button type="button" onClick={() => run("ship")} isLoading={isPending} fullWidth>
            Mark shipped
          </Button>
        </div>
      ) : null}

      {status === "SHIPPED" ? (
        <Button type="button" onClick={() => run("deliver")} isLoading={isPending} fullWidth>
          Mark delivered
        </Button>
      ) : null}

      {["PENDING", "CONFIRMED", "PACKED"].includes(status) ? (
        <Button
          type="button"
          variant="danger"
          fullWidth
          isLoading={isPending}
          onClick={() =>
            run("cancel", {
              confirmText:
                status === "PENDING"
                  ? "Cancel this order?"
                  : "Cancel this order and restore stock?",
            })
          }
        >
          Cancel order
        </Button>
      ) : null}

      {["DELIVERED", "CANCELLED", "RETURNED", "REFUNDED"].includes(status) ? (
        <p className="text-sm text-muted">No further actions for this status.</p>
      ) : null}

      {message ? (
        <p className="text-sm text-ink" role="status">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
