import { getDb } from "@/lib/db";

import type { AddressInput } from "./address-schema";

export const MAX_ADDRESSES = 10;

export async function saveAddressForCustomer(
  customerId: string,
  input: AddressInput,
  addressId?: string,
) {
  return getDb().$transaction(async (tx) => {
    const count = await tx.address.count({ where: { customerId } });
    if (!addressId && count >= MAX_ADDRESSES) throw new Error("ADDRESS_LIMIT");

    const data = {
      name: input.name,
      phone: input.phone,
      line1: input.line1,
      line2: input.line2 || null,
      city: input.city,
      state: input.state,
      pincode: input.pincode,
    };

    if (addressId) {
      const existing = await tx.address.findFirst({
        where: { id: addressId, customerId },
      });
      if (!existing) throw new Error("NOT_FOUND");

      const nextDefault = input.isDefault || existing.isDefault;
      if (nextDefault) {
        await tx.address.updateMany({
          where: { customerId },
          data: { isDefault: false },
        });
      }

      return tx.address.update({
        where: { id: existing.id },
        data: { ...data, isDefault: nextDefault },
      });
    }

    const nextDefault = input.isDefault || count === 0;
    if (nextDefault) {
      await tx.address.updateMany({
        where: { customerId },
        data: { isDefault: false },
      });
    }

    return tx.address.create({
      data: { customerId, ...data, isDefault: nextDefault },
    });
  });
}

export async function setDefaultAddressForCustomer(customerId: string, id: string) {
  return getDb().$transaction(async (tx) => {
    const existing = await tx.address.findFirst({ where: { id, customerId } });
    if (!existing) throw new Error("NOT_FOUND");

    await tx.address.updateMany({
      where: { customerId },
      data: { isDefault: false },
    });
    return tx.address.update({ where: { id }, data: { isDefault: true } });
  });
}

export async function deleteAddressForCustomer(customerId: string, id: string) {
  return getDb().$transaction(async (tx) => {
    const existing = await tx.address.findFirst({ where: { id, customerId } });
    if (!existing) throw new Error("NOT_FOUND");

    await tx.address.delete({ where: { id } });

    if (existing.isDefault) {
      const next = await tx.address.findFirst({
        where: { customerId },
        orderBy: { createdAt: "desc" },
      });
      if (next) {
        await tx.address.update({ where: { id: next.id }, data: { isDefault: true } });
      }
    }
  });
}
