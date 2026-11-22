import { NextResponse } from "next/server";

import { isAdminRole } from "@/features/admin/auth";
import { newsletterCsv } from "@/features/newsletter/csv";
import { listActiveNewsletterSubscribers } from "@/features/newsletter/queries";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await auth();
  if (!session?.user || !isAdminRole(session.user.role)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const subscribers = await listActiveNewsletterSubscribers();
  const csv = newsletterCsv(subscribers);
  const date = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="onusri-newsletter-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
