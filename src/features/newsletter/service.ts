import { Prisma } from "@/generated/prisma/client";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";

import { getDb } from "@/lib/db";

import {
  NEWSLETTER_RATE_MAX,
  NEWSLETTER_RATE_WINDOW_MS,
  NEWSLETTER_SOURCE,
  newsletterEmailSchema,
  newsletterTokenSchema,
} from "./schema";

export type SubscribeResult =
  | { ok: true }
  | { ok: false; reason: "INVALID" | "RATE_LIMIT" | "FAILED" };

async function hashClientIp(): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || headerStore.get("x-real-ip") || "unknown";
  const secret = process.env.AUTH_SECRET ?? "onusri-newsletter";

  return createHmac("sha256", secret).update(ip).digest("hex");
}

export async function subscribeToNewsletter(rawEmail: string): Promise<SubscribeResult> {
  const parsed = newsletterEmailSchema.safeParse(rawEmail);
  if (!parsed.success) return { ok: false, reason: "INVALID" };

  const email = parsed.data;
  const db = getDb();
  const ipHash = await hashClientIp();

  const existing = await db.newsletterSubscriber.findUnique({
    where: { email },
    select: { status: true },
  });

  if (existing) {
    if (existing.status === "UNSUBSCRIBED") {
      await db.newsletterSubscriber.update({
        where: { email },
        data: {
          status: "SUBSCRIBED",
          source: NEWSLETTER_SOURCE,
          consentAt: new Date(),
          unsubscribedAt: null,
          ipHash,
        },
      });
    }

    return { ok: true };
  }

  const windowStart = new Date(Date.now() - NEWSLETTER_RATE_WINDOW_MS);
  const recent = await db.newsletterSubscriber.count({
    where: { ipHash, createdAt: { gte: windowStart } },
  });

  if (recent >= NEWSLETTER_RATE_MAX) return { ok: false, reason: "RATE_LIMIT" };

  try {
    await db.newsletterSubscriber.create({
      data: {
        email,
        source: NEWSLETTER_SOURCE,
        ipHash,
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { ok: true };
    }
    throw error;
  }

  return { ok: true };
}

export async function unsubscribeByToken(rawToken: string): Promise<boolean> {
  const parsed = newsletterTokenSchema.safeParse(rawToken);
  if (!parsed.success) return false;

  const db = getDb();
  const subscriber = await db.newsletterSubscriber.findUnique({
    where: { unsubscribeToken: parsed.data },
    select: { id: true, status: true },
  });

  if (!subscriber) return false;

  if (subscriber.status !== "UNSUBSCRIBED") {
    await db.newsletterSubscriber.update({
      where: { id: subscriber.id },
      data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() },
    });
  }

  return true;
}
