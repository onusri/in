import { NextResponse } from "next/server";

import { getDb } from "@/lib/db";
import { markDatabaseHealthy } from "@/lib/db-resilience";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getDb().$queryRaw`SELECT 1`;
    markDatabaseHealthy();
    return NextResponse.json({
      ok: true,
      service: "onusri-api",
      db: "up",
      degraded: false,
    });
  } catch {
    return NextResponse.json(
      { ok: false, service: "onusri-api", db: "down", degraded: true },
      { status: 503 },
    );
  }
}
