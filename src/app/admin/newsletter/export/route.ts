import { NextResponse } from "next/server";

import { getAdminActor } from "@/features/admin/auth";
import { newsletterCsv } from "@/features/newsletter/csv";
import { listActiveNewsletterSubscribers } from "@/features/newsletter/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await getAdminActor();
  if (!admin) {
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
