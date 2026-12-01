import { cache } from "react";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { getDb } from "@/lib/db";

export type AdminActor = {
  id: string;
  name: string | null;
  email: string;
  role: "OWNER" | "STAFF";
};

/**
 * Resolves the signed-in session's `AdminUser` row. Sessions identify the
 * customer account (`session.user.id`), so admin-owned records (support
 * messages, assignments, settings audit) must use this id instead.
 */
export const findAdminActor = cache(async (email?: string | null): Promise<AdminActor | null> => {
  const normalized = email?.trim().toLowerCase();
  if (!normalized) return null;

  return getDb().adminUser.findFirst({
    where: { email: normalized, isActive: true },
    select: { id: true, name: true, email: true, role: true },
  });
});

/**
 * Server-side admin gate for non-navigation code (server actions, route
 * handlers). The database is the source of truth so deactivation or demotion
 * revokes access immediately; the JWT role is only a hint.
 */
export async function getAdminActor(): Promise<AdminActor | null> {
  const session = await auth();
  if (!session?.user) return null;
  return findAdminActor(session.user.email);
}

async function resolveAdminSession() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const admin = await findAdminActor(session.user.email);
  if (!admin) redirect("/account");

  // Overlay the live database role so stale JWT claims cannot grant access.
  session.user.role = admin.role;
  return { session, admin };
}

export async function requireAdmin() {
  return (await resolveAdminSession()).session;
}

export async function requireOwner() {
  const { session, admin } = await resolveAdminSession();
  if (admin.role !== "OWNER") redirect("/admin");
  return session;
}

export async function requireAdminActor() {
  return resolveAdminSession();
}

export async function requireOwnerActor() {
  const resolved = await resolveAdminSession();
  if (resolved.admin.role !== "OWNER") redirect("/admin");
  return resolved;
}
