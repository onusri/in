import { describe, expect, it } from "vitest";

import {
  hasDuplicateColumns,
  toEditorGrid,
  toRowRecords,
} from "../../src/features/admin/lib/size-guide-input";

describe("admin size guide input", () => {
  it("defaults an empty guide to one size column and one row", () => {
    expect(toEditorGrid(null)).toEqual({ columns: ["size"], rows: [[""]] });
    expect(toEditorGrid([])).toEqual({ columns: ["size"], rows: [[""]] });
    expect(toEditorGrid([{}])).toEqual({ columns: ["size"], rows: [[""]] });
  });

  it("derives columns in first-seen order and aligns row values", () => {
    const grid = toEditorGrid([
      { size: "2.4", diameter: "5.8 cm" },
      { size: "2.6", diameter: "6.0 cm" },
    ]);

    expect(grid).toEqual({
      columns: ["size", "diameter"],
      rows: [
        ["2.4", "5.8 cm"],
        ["2.6", "6.0 cm"],
      ],
    });
  });

  it("keeps extra keys from later rows without losing values", () => {
    const grid = toEditorGrid([
      { size: "S", length: "16 in" },
      { size: "M", length: "18 in", note: "adjustable" },
    ]);

    expect(grid.columns).toEqual(["size", "length", "note"]);
    expect(grid.rows[1]).toEqual(["M", "18 in", "adjustable"]);
  });

  it("ignores non-object row entries", () => {
    const grid = toEditorGrid([{ size: "S" }, "bad", null, 3, { size: "M" }]);

    expect(grid).toEqual({
      columns: ["size"],
      rows: [["S"], ["M"]],
    });
  });

  it("serialises aligned rows into trimmed keyed objects", () => {
    const rows = toRowRecords(
      [" size ", "diameter"],
      [
        [" 2.4 ", "5.8 cm"],
        ["2.6", ""],
      ],
    );

    expect(rows).toEqual([
      { size: "2.4", diameter: "5.8 cm" },
      { size: "2.6", diameter: "" },
    ]);
  });

  it("detects duplicate column names case-insensitively", () => {
    expect(hasDuplicateColumns(["size", "Size"])).toBe(true);
    expect(hasDuplicateColumns([" size ", "diameter"])).toBe(false);
    expect(hasDuplicateColumns(["size", "note"])).toBe(false);
  });
});
