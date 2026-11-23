import Link from "next/link";
import { History } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { requireOwner } from "@/features/admin/auth";
import { RestoreSettingButton } from "@/features/admin/components/restore-setting-button";
import { getSettingAuditLog } from "@/features/admin/settings-queries";

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function AdminSettingsAuditPage() {
  await requireOwner();
  const rows = await getSettingAuditLog(100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Configuration</p>
          <h1 className="font-display text-h1 text-ink">Settings audit</h1>
          <p className="text-sm text-muted">
            Latest {rows.length} change(s). The log is append-only.
          </p>
        </div>
        <Link href="/admin/settings" className="text-sm font-medium underline">
          Back to settings
        </Link>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={<History className="size-5" aria-hidden="true" />}
          title="No setting changes yet."
          description="Changes to business settings will appear here with who, when, and before/after."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                <th scope="col" className="p-3">
                  When
                </th>
                <th scope="col" className="p-3">
                  Setting
                </th>
                <th scope="col" className="p-3">
                  Actor
                </th>
                <th scope="col" className="p-3">
                  Before
                </th>
                <th scope="col" className="p-3">
                  After
                </th>
                <th scope="col" className="p-3">
                  Restore
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border/60 align-top">
                  <td className="p-3 whitespace-nowrap text-muted">
                    {dateTimeFormatter.format(row.createdAt)}
                  </td>
                  <td className="p-3">
                    <span className="font-medium text-ink">{row.label}</span>
                    <span className="block text-xs text-muted">{row.key}</span>
                  </td>
                  <td className="p-3">{row.actorName}</td>
                  <td className="max-w-64 p-3 break-words">{row.before}</td>
                  <td className="max-w-64 p-3 break-words">{row.after}</td>
                  <td className="p-3">
                    {row.canRestore ? (
                      <RestoreSettingButton auditId={row.id} label={row.label} />
                    ) : (
                      <span className="text-xs text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
