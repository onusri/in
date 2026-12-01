import { describe, expect, it } from "vitest";

import {
  normalizeSupportTicketFilters,
  SUPPORT_UNASSIGNED,
} from "../../src/features/support/support-admin-queries";

describe("admin support ticket filters", () => {
  it("keeps valid status, priority, assignee, and search values", () => {
    const filters = normalizeSupportTicketFilters({
      status: "OPEN",
      priority: "HIGH",
      assignee: SUPPORT_UNASSIGNED,
      search: "  tracking ",
    });

    expect(filters).toEqual({
      status: "OPEN",
      priority: "HIGH",
      assignee: SUPPORT_UNASSIGNED,
      search: "tracking",
    });
  });

  it("drops unknown status and priority values", () => {
    const filters = normalizeSupportTicketFilters({
      status: "INVALID",
      priority: "CRITICAL",
    });

    expect(filters).toEqual({});
  });

  it("ignores blank search and truncates long search terms", () => {
    expect(normalizeSupportTicketFilters({ search: "   " })).toEqual({});

    const longSearch = "a".repeat(150);
    expect(normalizeSupportTicketFilters({ search: longSearch }).search).toHaveLength(100);
  });

  it("keeps an admin id as the assignee filter", () => {
    expect(normalizeSupportTicketFilters({ assignee: "admin_123" }).assignee).toBe("admin_123");
  });
});
