import { describe, expect, it } from "vitest";

import { isAnnouncementLive } from "../../src/lib/announcement";

describe("announcement expiry", () => {
  it("hides a blank announcement", () => {
    expect(isAnnouncementLive("", "", new Date("2026-11-23T00:00:00.000Z"))).toBe(false);
    expect(isAnnouncementLive("   ", "2026-11-27", new Date("2026-11-23T00:00:00.000Z"))).toBe(
      false,
    );
  });

  it("shows an announcement with no end date", () => {
    expect(isAnnouncementLive("Wedding edit", "", new Date("2030-01-01T00:00:00.000Z"))).toBe(true);
  });

  it("keeps the announcement until the end of the IST end date", () => {
    const now = new Date("2026-11-23T00:00:00.000Z");
    expect(isAnnouncementLive("Wedding edit", "2026-11-27", now)).toBe(true);
    expect(isAnnouncementLive("Wedding edit", "2026-11-22", now)).toBe(false);
  });

  it("expires immediately after the IST end instant", () => {
    const lastMoment = new Date("2026-11-27T18:29:59.999Z");
    const after = new Date("2026-11-27T18:30:00.000Z");
    expect(isAnnouncementLive("Wedding edit", "2026-11-27", lastMoment)).toBe(true);
    expect(isAnnouncementLive("Wedding edit", "2026-11-27", after)).toBe(false);
  });
});
