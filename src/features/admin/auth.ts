import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export function isAdminRole(role?: string | null): boolean {
  return role === "OWNER" || role === "STAFF";
}

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  if (!isAdminRole(session.user.role)) redirect("/account");
  return session;
}

export async function requireOwner() {
  const session = await requireAdmin();
  if (session.user.role !== "OWNER") redirect("/admin");
  return session;
}
