import { describe, expect, it } from "vitest";

import {
  createSupportTicketSchema,
  staffSupportUpdateSchema,
  supportMessageSchema,
} from "../../src/features/support/support-schema";

describe("support schemas", () => {
  it("accepts a valid ticket and trims fields", () => {
    const parsed = createSupportTicketSchema.parse({
      contactName: "  Anjali Gogoi ",
      contactEmail: " User@Example.COM ",
      category: "ORDER_DELIVERY",
      subject: "  Where is my order? ",
      message: "  Please share the tracking link. ",
    });

    expect(parsed.contactName).toBe("Anjali Gogoi");
    expect(parsed.contactEmail).toBe("user@example.com");
    expect(parsed.subject).toBe("Where is my order?");
  });

  it("treats empty optional contact fields as absent", () => {
    const parsed = createSupportTicketSchema.parse({
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      category: "OTHER",
      subject: "Help",
      message: "Need help",
      orderId: "",
    });

    expect(parsed.contactName).toBeUndefined();
    expect(parsed.contactEmail).toBeUndefined();
    expect(parsed.contactPhone).toBeUndefined();
    expect(parsed.orderId).toBeUndefined();
  });

  it("rejects invalid category, subject and message", () => {
    expect(
      createSupportTicketSchema.safeParse({
        category: "NOT_A_CATEGORY",
        subject: "Help",
        message: "Need help",
      }).success,
    ).toBe(false);

    expect(
      createSupportTicketSchema.safeParse({
        category: "OTHER",
        subject: "Hi",
        message: "Need help",
      }).success,
    ).toBe(false);

    expect(
      createSupportTicketSchema.safeParse({
        category: "OTHER",
        subject: "Help",
        message: "",
      }).success,
    ).toBe(false);
  });

  it("defaults staff messages to public and supports internal notes", () => {
    expect(supportMessageSchema.parse({ body: "Hello" }).isInternal).toBe(false);
    expect(supportMessageSchema.parse({ body: "Hello", isInternal: true }).isInternal).toBe(true);
  });

  it("requires at least one staff update field", () => {
    expect(staffSupportUpdateSchema.safeParse({}).success).toBe(false);
    expect(staffSupportUpdateSchema.safeParse({ status: "OPEN" }).success).toBe(true);
    expect(staffSupportUpdateSchema.safeParse({ assignedToId: null }).success).toBe(true);
    expect(staffSupportUpdateSchema.safeParse({ assignedToId: "" }).success).toBe(false);
  });
});
