import { OrderStatus, PaymentStatus, ShipmentStatus } from "@prisma/client";

import { getDb } from "@/lib/db";

import {
  canTransition,
  nextStatus,
  type AdminOrderAction,
} from "./lib/order-status";

export type AdvanceOrderInput = {
  orderId: string;
  action: AdminOrderAction;
  courier?: string;
  awb?: string;
  trackingUrl?: string;
};

export async function advanceOrder(
  input: AdvanceOrderInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const db = getDb();

  try {
    await db.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: input.orderId },
        include: { items: true, payment: true, shipment: true },
      });

      if (!order) throw new Error("NOT_FOUND");
      if (!canTransition(order.status, input.action)) {
        throw new Error("INVALID_TRANSITION");
      }

      if (input.action === "cancel") {
        const shouldRestock =
          order.status === OrderStatus.CONFIRMED || order.status === OrderStatus.PACKED;

        if (shouldRestock) {
          for (const item of order.items) {
            if (!item.variantId) continue;
            await tx.inventory.updateMany({
              where: { variantId: item.variantId },
              data: { quantity: { increment: item.quantity } },
            });
          }
        }

        await tx.order.update({
          where: { id: order.id },
          data: { status: OrderStatus.CANCELLED, cancelledAt: new Date() },
        });
        await tx.orderEvent.create({
          data: {
            orderId: order.id,
            type: "CANCELLED",
            message: shouldRestock
              ? "Order cancelled by admin; stock restored"
              : "Order cancelled by admin",
          },
        });
        return;
      }

      if (input.action === "ship") {
        const courier = input.courier?.trim();
        const awb = input.awb?.trim();
        if (!courier || !awb) throw new Error("SHIPMENT_REQUIRED");

        await tx.shipment.upsert({
          where: { orderId: order.id },
          update: {
            courier,
            awb,
            trackingUrl: input.trackingUrl?.trim() || null,
            status: ShipmentStatus.IN_TRANSIT,
            shippedAt: new Date(),
          },
          create: {
            orderId: order.id,
            courier,
            awb,
            trackingUrl: input.trackingUrl?.trim() || null,
            status: ShipmentStatus.IN_TRANSIT,
            shippedAt: new Date(),
          },
        });
      }

      if (input.action === "deliver") {
        if (order.shipment) {
          await tx.shipment.update({
            where: { orderId: order.id },
            data: { status: ShipmentStatus.DELIVERED, deliveredAt: new Date() },
          });
        }

        if (order.payment?.method === "COD") {
          await tx.payment.update({
            where: { orderId: order.id },
            data: { status: PaymentStatus.PAID },
          });
        }
      }

      const status = nextStatus(input.action);
      await tx.order.update({ where: { id: order.id }, data: { status } });
      await tx.orderEvent.create({
        data: {
          orderId: order.id,
          type: status,
          message: `Order marked ${status.toLowerCase()}`,
        },
      });
    });

    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (["NOT_FOUND", "INVALID_TRANSITION", "SHIPMENT_REQUIRED"].includes(message)) {
      return { ok: false, error: message };
    }
    return { ok: false, error: "UPDATE_FAILED" };
  }
}
