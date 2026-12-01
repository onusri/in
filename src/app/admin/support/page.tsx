import Link from "next/link";
import { Inbox } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requireAdmin } from "@/features/admin/auth";
import { SupportPriorityBadge } from "@/features/support/components/support-priority-badge";
import { SupportStatusBadge } from "@/features/support/components/support-status-badge";
import {
  listSupportAssignees,
  listSupportTicketsForStaff,
  normalizeSupportTicketFilters,
  SUPPORT_UNASSIGNED,
} from "@/features/support/support-admin-queries";
import {
  supportCategoryLabels,
  supportPriorityLabels,
  supportStatusLabels,
} from "@/features/support/support-status";
import type { SupportPriority, SupportStatus } from "@/generated/prisma/client";

export const metadata = { title: "Support inbox" };

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

const statuses = Object.keys(supportStatusLabels) as SupportStatus[];
const priorities = Object.keys(supportPriorityLabels) as SupportPriority[];

export default async function AdminSupportPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string;
    priority?: string;
    assignee?: string;
    search?: string;
  }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const filters = normalizeSupportTicketFilters(params);

  const [tickets, assignees] = await Promise.all([
    listSupportTicketsForStaff(filters),
    listSupportAssignees(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest text-muted uppercase">Customer care</p>
        <h1 className="font-display text-h1 text-ink">Support</h1>
        <p className="text-sm text-muted">{tickets.length} result(s)</p>
      </div>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-surface p-4"
      >
        <div className="min-w-56 flex-1 space-y-1">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            name="search"
            defaultValue={params.search ?? ""}
            placeholder="Subject, contact, or order number"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue={filters.status ?? ""}>
            <option value="">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {supportStatusLabels[status]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="priority">Priority</Label>
          <Select id="priority" name="priority" defaultValue={filters.priority ?? ""}>
            <option value="">All priorities</option>
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {supportPriorityLabels[priority]}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="assignee">Assigned to</Label>
          <Select id="assignee" name="assignee" defaultValue={filters.assignee ?? ""}>
            <option value="">Anyone</option>
            <option value={SUPPORT_UNASSIGNED}>Unassigned</option>
            {assignees.map((admin) => (
              <option key={admin.id} value={admin.id}>
                {admin.name ?? admin.email}
              </option>
            ))}
          </Select>
        </div>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
        <Link href="/admin/support" className="text-sm underline">
          Reset
        </Link>
      </form>

      {tickets.length === 0 ? (
        <EmptyState
          icon={<Inbox className="size-5" aria-hidden="true" />}
          title="No tickets match these filters"
          description="New customer requests appear here as soon as they are submitted."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Support tickets</caption>
            <thead>
              <tr className="border-b border-border text-xs tracking-wide text-muted uppercase">
                <th scope="col" className="p-3">
                  Ticket
                </th>
                <th scope="col" className="p-3">
                  Category
                </th>
                <th scope="col" className="p-3">
                  Status
                </th>
                <th scope="col" className="p-3">
                  Priority
                </th>
                <th scope="col" className="p-3">
                  Assignee
                </th>
                <th scope="col" className="p-3">
                  Last activity
                </th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => {
                const contact = [ticket.contactName, ticket.contactEmail ?? ticket.contactPhone]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <tr key={ticket.id} className="border-b border-border/60">
                    <td className="p-3">
                      <Link href={`/admin/support/${ticket.id}`} className="font-medium underline">
                        {ticket.subject}
                      </Link>
                      <span className="mt-0.5 block text-xs text-muted">{contact}</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {ticket._count.messages} message
                        {ticket._count.messages === 1 ? "" : "s"}
                        {ticket.order ? ` · Order ${ticket.order.orderNumber}` : ""}
                      </span>
                    </td>
                    <td className="p-3">{supportCategoryLabels[ticket.category]}</td>
                    <td className="p-3">
                      <SupportStatusBadge status={ticket.status} />
                    </td>
                    <td className="p-3">
                      <SupportPriorityBadge priority={ticket.priority} />
                    </td>
                    <td className="p-3">
                      {ticket.assignedTo
                        ? (ticket.assignedTo.name ?? ticket.assignedTo.email)
                        : "Unassigned"}
                    </td>
                    <td className="p-3 text-muted tabular-nums">
                      {dateTimeFormatter.format(ticket.lastMessageAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
