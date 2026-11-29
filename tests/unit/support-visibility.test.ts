import { describe, expect, it } from "vitest";

import { visibleSupportMessages } from "../../src/features/support/support-visibility";

const messages = [
  { id: "1", body: "Customer message", isInternal: false },
  { id: "2", body: "Internal note", isInternal: true },
  { id: "3", body: "Staff reply", isInternal: false },
];

describe("support message visibility", () => {
  it("hides internal notes from customers", () => {
    const visible = visibleSupportMessages(messages, "CUSTOMER");
    expect(visible.map((message) => message.id)).toEqual(["1", "3"]);
  });

  it("shows internal notes to staff", () => {
    expect(visibleSupportMessages(messages, "STAFF")).toHaveLength(3);
  });
});
