"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { SupportPriority, SupportStatus } from "@/generated/prisma/client";

import { updateSupportTicketAsStaff, type AdminSupportActionState } from "../support-admin-actions";
import { nextSupportStatuses, supportPriorityLabels, supportStatusLabels } from "../support-status";

const initialState: AdminSupportActionState = { status: "idle" };

const priorities: SupportPriority[] = ["NORMAL", "HIGH", "URGENT"];

export function AdminTicketControls({
  ticketId,
  status,
  priority,
  assignedToId,
  assignees,
}: {
  ticketId: string;
  status: SupportStatus;
  priority: SupportPriority;
  assignedToId: string | null;
  assignees: { id: string; name: string | null; email: string }[];
}) {
  const [state, formAction, isPending] = useActionState(updateSupportTicketAsStaff, initialState);

  const statusOptions: SupportStatus[] = [status, ...nextSupportStatuses(status)];

  return (
    <form
      key={`${status}-${priority}-${assignedToId ?? "unassigned"}`}
      action={formAction}
      className="space-y-4"
    >
      <input type="hidden" name="ticketId" value={ticketId} />

      <div className="space-y-1">
        <Label htmlFor="ticket-status">Status</Label>
        <Select id="ticket-status" name="status" defaultValue={status} containerClassName="w-full">
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {supportStatusLabels[option]}
              {option === status ? " (current)" : ""}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-1">
        <Label htmlFor="ticket-priority">Priority</Label>
        <Select
          id="ticket-priority"
          name="priority"
          defaultValue={priority}
          containerClassName="w-full"
        >
          {priorities.map((option) => (
            <option key={option} value={option}>
              {supportPriorityLabels[option]}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-1">
        <Label htmlFor="ticket-assignee">Assigned to</Label>
        <Select
          id="ticket-assignee"
          name="assignedToId"
          defaultValue={assignedToId ?? ""}
          containerClassName="w-full"
        >
          <option value="">Unassigned</option>
          {assignees.map((admin) => (
            <option key={admin.id} value={admin.id}>
              {admin.name ?? admin.email}
            </option>
          ))}
        </Select>
      </div>

      <p className="text-xs text-muted">
        Status, priority, and assignment changes are recorded on the ticket.
      </p>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      {state.status === "success" && state.message ? (
        <p className="text-sm text-accent" role="status">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" variant="secondary" fullWidth isLoading={isPending}>
        Save changes
      </Button>
    </form>
  );
}
