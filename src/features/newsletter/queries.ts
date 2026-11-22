import { getDb } from "@/lib/db";

export async function listNewsletterSubscribers(limit = 500) {
  return getDb().newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    select: {
      id: true,
      email: true,
      status: true,
      source: true,
      createdAt: true,
    },
  });
}

export async function getNewsletterStats() {
  const db = getDb();
  const [total, subscribed] = await Promise.all([
    db.newsletterSubscriber.count(),
    db.newsletterSubscriber.count({ where: { status: "SUBSCRIBED" } }),
  ]);

  return { total, subscribed };
}

export async function listActiveNewsletterSubscribers() {
  return getDb().newsletterSubscriber.findMany({
    where: { status: "SUBSCRIBED" },
    orderBy: { createdAt: "asc" },
    select: {
      email: true,
      source: true,
      consentAt: true,
      createdAt: true,
    },
  });
}
