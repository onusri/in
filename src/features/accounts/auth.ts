import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export type CustomerSession = {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    role?: "OWNER" | "STAFF" | "CUSTOMER";
  };
};

export async function requireCustomer(): Promise<CustomerSession> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session as CustomerSession;
}
