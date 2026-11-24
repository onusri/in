import { describe, expect, it } from "vitest";

import {
  formatPaiseInput,
  formatSettingValue,
  parsePaiseInput,
  toSettingInputValue,
} from "../../src/features/admin/lib/settings-input";
import { formatInr } from "../../src/lib/money";

describe("admin settings input", () => {
  it("formats paise for rupee inputs", () => {
    expect(formatPaiseInput(199900)).toBe("1999");
    expect(formatPaiseInput(9900)).toBe("99");
    expect(formatPaiseInput(99950)).toBe("999.50");
  });

  it("parses rupee inputs into paise", () => {
    expect(parsePaiseInput("1999")).toBe(199900);
    expect(parsePaiseInput("1,999.50")).toBe(199950);
    expect(parsePaiseInput("0")).toBe(0);
    expect(parsePaiseInput("")).toBeNull();
    expect(parsePaiseInput("-1")).toBeNull();
    expect(parsePaiseInput("1.999")).toBeNull();
    expect(parsePaiseInput("1000001")).toBeNull();
  });

  it("builds form values for each kind", () => {
    expect(toSettingInputValue("tax.inclusive", true)).toBe(true);
    expect(toSettingInputValue("commerce.flatShippingPaise", 9900)).toBe("99");
    expect(toSettingInputValue("tax.defaultRatePct", 5)).toBe("5");
    expect(toSettingInputValue("system.announcementEndsAt", "2026-11-27")).toBe("2026-11-27");
  });

  it("formats audit values", () => {
    expect(formatSettingValue("tax.inclusive", true)).toBe("On");
    expect(formatSettingValue("tax.inclusive", false)).toBe("Off");
    expect(formatSettingValue("commerce.freeShippingThresholdPaise", 199900)).toBe(
      formatInr(199900),
    );
    expect(formatSettingValue("tax.defaultRatePct", 5)).toBe("5%");
    expect(formatSettingValue("system.announcement", "")).toBe("—");
    expect(formatSettingValue("system.announcement", "Wedding edit")).toBe("Wedding edit");
  });
});
