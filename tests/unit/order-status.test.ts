import { describe, expect, it } from "vitest";

import {
  canTransition,
  nextStatus,
} from "../../src/features/admin/lib/order-status";

describe("admin order status machine", () => {
  it("allows valid transitions", () => {
    expect(canTransition("CONFIRMED", "pack")).toBe(true);
    expect(canTransition("PACKED", "ship")).toBe(true);
    expect(canTransition("SHIPPED", "deliver")).toBe(true);
    expect(canTransition("CONFIRMED", "cancel")).toBe(true);
  });

  it("rejects invalid transitions", () => {
    expect(canTransition("DELIVERED", "cancel")).toBe(false);
    expect(canTransition("SHIPPED", "pack")).toBe(false);
    expect(canTransition("CANCELLED", "confirm")).toBe(false);
  });

  it("maps actions to statuses", () => {
    expect(nextStatus("confirm")).toBe("CONFIRMED");
    expect(nextStatus("pack")).toBe("PACKED");
    expect(nextStatus("ship")).toBe("SHIPPED");
    expect(nextStatus("deliver")).toBe("DELIVERED");
    expect(nextStatus("cancel")).toBe("CANCELLED");
  });
});
