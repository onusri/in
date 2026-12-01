import { Prisma } from "@/generated/prisma/client";

import { getDb } from "@/lib/db";

import { staffChangeGuard } from "./staff-rules";
import type { StaffCreateValues, StaffRole } from "./staff-schema";

export type CreateStaffResult = { ok: true; id: string } | { ok: false; error: "EMAIL_TAKEN" };

export type UpdateStaffResult =
  { ok: true } | { ok: false; error: "NOT_FOUND" | "SELF_CHANGE" | "LAST_OWNER" };

export async function listStaffUsers() {
  return getDb().adminUser.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
}

export async function createStaffUser(input: StaffCreateValues): Promise<CreateStaffResult> {
  try {
    const admin = await getDb().adminUser.create({
      data: {
        email: input.email,
        name: input.name ?? null,
        role: input.role,
      },
      select: { id: true },
    });

    return { ok: true, id: admin.id };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { ok: false, error: "EMAIL_TAKEN" };
    }
    throw error;
  }
}

export async function updateStaffUser(input: {
  id: string;
  actorId: string;
  role?: StaffRole;
  isActive?: boolean;
}): Promise<UpdateStaffResult> {
  const db = getDb();
  const target = await db.adminUser.findUnique({
    where: { id: input.id },
    select: { id: true, role: true, isActive: true },
  });

  if (!target) return { ok: false, error: "NOT_FOUND" };

  const activeOwners = await db.adminUser.findMany({
    where: { role: "OWNER", isActive: true },
    select: { id: true },
  });

  const guard = staffChangeGuard({
    actorId: input.actorId,
    targetId: target.id,
    currentRole: target.role,
    currentIsActive: target.isActive,
    activeOwnerIds: activeOwners.map((owner) => owner.id),
    nextRole: input.role,
    nextIsActive: input.isActive,
  });

  if (guard) return { ok: false, error: guard };

  await db.adminUser.update({
    where: { id: target.id },
    data: {
      ...(input.role !== undefined ? { role: input.role } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    },
  });

  return { ok: true };
}
