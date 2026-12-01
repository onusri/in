import { describe, expect, it } from "vitest";

import {
  canTransitionSupportStatus,
  isCustomerMessageStatusAllowed,
  nextSupportStatuses,
  statusAfterCustomerMessage,
  statusAfterStaffMessage,
} from "../../src/features/support/support-status";

describe("support status rules", () => {
  it("allows only the documented staff transitions", () => {
    expect(canTransitionSupportStatus("NEW", "OPEN")).toBe(true);
    expect(canTransitionSupportStatus("NEW", "RESOLVED")).toBe(true);
    expect(canTransitionSupportStatus("NEW", "AWAITING_CUSTOMER")).toBe(false);
    expect(canTransitionSupportStatus("OPEN", "AWAITING_CUSTOMER")).toBe(true);
    expect(canTransitionSupportStatus("OPEN", "CLOSED")).toBe(false);
    expect(canTransitionSupportStatus("AWAITING_CUSTOMER", "OPEN")).toBe(true);
    expect(canTransitionSupportStatus("RESOLVED", "CLOSED")).toBe(true);
    expect(canTransitionSupportStatus("RESOLVED", "OPEN")).toBe(true);
    expect(canTransitionSupportStatus("CLOSED", "OPEN")).toBe(true);
    expect(canTransitionSupportStatus("OPEN", "OPEN")).toBe(false);
  });

  it("lists the statuses the inbox may move a ticket to", () => {
    expect(nextSupportStatuses("NEW")).toEqual(["OPEN", "RESOLVED"]);
    expect(nextSupportStatuses("OPEN")).toEqual(["AWAITING_CUSTOMER", "RESOLVED"]);
    expect(nextSupportStatuses("AWAITING_CUSTOMER")).toEqual(["OPEN", "RESOLVED"]);
    expect(nextSupportStatuses("RESOLVED")).toEqual(["CLOSED", "OPEN"]);
    expect(nextSupportStatuses("CLOSED")).toEqual(["OPEN"]);
  });

  it("reopens awaiting/resolved tickets when the customer replies", () => {
    expect(statusAfterCustomerMessage("NEW")).toBe("NEW");
    expect(statusAfterCustomerMessage("OPEN")).toBe("OPEN");
    expect(statusAfterCustomerMessage("AWAITING_CUSTOMER")).toBe("OPEN");
    expect(statusAfterCustomerMessage("RESOLVED")).toBe("OPEN");
    expect(statusAfterCustomerMessage("CLOSED")).toBe("CLOSED");
  });

  it("blocks customer messages on closed tickets", () => {
    expect(isCustomerMessageStatusAllowed("NEW")).toBe(true);
    expect(isCustomerMessageStatusAllowed("RESOLVED")).toBe(true);
    expect(isCustomerMessageStatusAllowed("CLOSED")).toBe(false);
  });

  it("opens new tickets on the first public staff reply", () => {
    expect(statusAfterStaffMessage("NEW")).toBe("OPEN");
    expect(statusAfterStaffMessage("OPEN")).toBe("OPEN");
    expect(statusAfterStaffMessage("AWAITING_CUSTOMER")).toBe("AWAITING_CUSTOMER");
    expect(statusAfterStaffMessage("CLOSED")).toBe("CLOSED");
  });
});
