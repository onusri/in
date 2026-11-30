import type { OrderStatus, PaymentMethod, Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

const orderStatuses = new Set<string>([
  "PENDING",
  "CONFIRMED",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
  "REFUNDED",
]);

const paymentMethods = new Set<string>(["RAZORPAY"]);

export async function getDashboardData() {
  const db = getDb();
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [ordersToday, toShip, revenueToday, recentOrders, inventories] = await Promise.all([
    db.order.count({ where: { placedAt: { gte: startOfDay } } }),
    db.order.count({ where: { status: { in: ["CONFIRMED", "PACKED"] } } }),
    db.order.aggregate({
      where: { placedAt: { gte: startOfDay }, status: { not: "CANCELLED" } },
      _sum: { totalPaise: true },
    }),
    db.order.findMany({
      take: 8,
      orderBy: { placedAt: "desc" },
      include: { _count: { select: { items: true } } },
    }),
    db.inventory.findMany({
      include: { variant: { include: { product: true } } },
    }),
  ]);

  const lowStock = inventories.filter(
    (inventory) => inventory.quantity <= inventory.lowStockThreshold,
  );

  return {
    ordersToday,
    toShip,
    revenueTodayPaise: revenueToday._sum.totalPaise ?? 0,
    recentOrders,
    lowStock,
  };
}

export async function getAdminOrders(params: {
  status?: string;
  payment?: string;
  search?: string;
}) {
  const db = getDb();
  const where: Prisma.OrderWhereInput = {};

  if (params.status && orderStatuses.has(params.status)) {
    where.status = params.status as OrderStatus;
  }
  if (params.payment && paymentMethods.has(params.payment)) {
    where.paymentMethod = params.payment as PaymentMethod;
  }
  if (params.search) {
    where.OR = [
      { orderNumber: { contains: params.search, mode: "insensitive" } },
      { shippingAddress: { path: ["phone"], string_contains: params.search } },
      { shippingAddress: { path: ["email"], string_contains: params.search } },
    ];
  }

  return db.order.findMany({
    where,
    orderBy: { placedAt: "desc" },
    take: 100,
    include: { _count: { select: { items: true } } },
  });
}

export async function getAdminOrderById(id: string) {
  return getDb().order.findUnique({
    where: { id },
    include: {
      items: { orderBy: { createdAt: "asc" } },
      events: { orderBy: { createdAt: "asc" } },
      payment: true,
      shipment: true,
    },
  });
}
