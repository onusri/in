import { describe, expect, it } from "vitest";

import {
  formatCollectionDate,
  getCollectionState,
  parseCollectionDate,
} from "../../src/features/admin/lib/collection-input";

describe("admin collection input", () => {
  it("parses IST start and end boundaries", () => {
    const start = parseCollectionDate("2026-11-27", "start");
    const end = parseCollectionDate("2026-11-27", "end");

    expect(start).toEqual({ ok: true, date: new Date("2026-11-26T18:30:00.000Z") });
    expect(end).toEqual({ ok: true, date: new Date("2026-11-27T18:29:59.999Z") });
  });

  it("treats blank dates as unbounded", () => {
    expect(parseCollectionDate("", "start")).toEqual({ ok: true, date: null });
    expect(parseCollectionDate("   ", "end")).toEqual({ ok: true, date: null });
  });

  it("rejects invalid calendar dates", () => {
    expect(parseCollectionDate("2026-02-31", "start")).toEqual({ ok: false });
    expect(parseCollectionDate("27-11-2026", "start")).toEqual({ ok: false });
    expect(parseCollectionDate("not-a-date", "end")).toEqual({ ok: false });
  });

  it("formats stored boundaries back to IST dates", () => {
    const start = parseCollectionDate("2026-11-27", "start");
    const end = parseCollectionDate("2026-11-27", "end");

    expect(start.ok && formatCollectionDate(start.date)).toBe("2026-11-27");
    expect(end.ok && formatCollectionDate(end.date)).toBe("2026-11-27");
    expect(formatCollectionDate(null)).toBe("");
  });

  it("derives the collection state", () => {
    const now = new Date("2026-11-23T00:00:00.000Z");
    const base = {
      isActive: true,
      startsAt: null,
      endsAt: null,
      deletedAt: null,
    };

    expect(getCollectionState(base, now)).toBe("live");
    expect(
      getCollectionState({ ...base, deletedAt: new Date("2026-11-22T00:00:00.000Z") }, now),
    ).toBe("archived");
    expect(getCollectionState({ ...base, isActive: false }, now)).toBe("inactive");
    expect(
      getCollectionState({ ...base, startsAt: new Date("2026-11-24T00:00:00.000Z") }, now),
    ).toBe("scheduled");
    expect(getCollectionState({ ...base, endsAt: new Date("2026-11-22T00:00:00.000Z") }, now)).toBe(
      "ended",
    );
    expect(
      getCollectionState(
        {
          ...base,
          startsAt: new Date("2026-11-22T00:00:00.000Z"),
          endsAt: new Date("2026-11-24T00:00:00.000Z"),
        },
        now,
      ),
    ).toBe("live");
  });
});
