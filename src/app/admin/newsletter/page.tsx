import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import { getNewsletterStats, listNewsletterSubscribers } from "@/features/newsletter/queries";

export default async function AdminNewsletterPage() {
  await requireAdmin();
  const [stats, subscribers] = await Promise.all([
    getNewsletterStats(),
    listNewsletterSubscribers(),
  ]);

  const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-widest text-muted uppercase">Admin</p>
          <h1 className="font-display text-h1 text-ink">Newsletter</h1>
          <p className="text-sm text-muted">
            {stats.subscribed} subscribed · {stats.total} total
          </p>
        </div>
        <Link
          href="/admin/newsletter/export"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
        >
          Export CSV
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subscribers</CardTitle>
        </CardHeader>
        <CardContent>
          {subscribers.length === 0 ? (
            <p className="text-sm text-muted">No subscribers yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                    <th scope="col" className="py-2 pr-4">
                      Email
                    </th>
                    <th scope="col" className="py-2 pr-4">
                      Status
                    </th>
                    <th scope="col" className="py-2 pr-4">
                      Source
                    </th>
                    <th scope="col" className="py-2">
                      Joined
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map((subscriber) => (
                    <tr key={subscriber.id} className="border-b border-border/60 last:border-0">
                      <td className="py-3 pr-4 text-ink">{subscriber.email}</td>
                      <td className="py-3 pr-4">
                        <Badge
                          variant={subscriber.status === "SUBSCRIBED" ? "success" : "neutral"}
                        >
                          {subscriber.status === "SUBSCRIBED" ? "Subscribed" : "Unsubscribed"}
                        </Badge>
                      </td>
                      <td className="py-3 pr-4 text-muted capitalize">{subscriber.source}</td>
                      <td className="py-3 text-muted">{dateFormat.format(subscriber.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
