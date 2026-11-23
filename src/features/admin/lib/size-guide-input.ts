export type SizeGuideGrid = {
  columns: string[];
  rows: string[][];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function toEditorGrid(raw: unknown): SizeGuideGrid {
  const records = Array.isArray(raw) ? raw.filter(isRecord) : [];
  const columns: string[] = [];

  for (const record of records) {
    for (const key of Object.keys(record)) {
      if (!columns.includes(key)) columns.push(key);
    }
  }

  if (columns.length === 0) {
    return { columns: ["size"], rows: [[""]] };
  }

  const rows = records.map((record) => columns.map((column) => String(record[column] ?? "")));
  return { columns, rows: rows.length > 0 ? rows : [columns.map(() => "")] };
}

export function toRowRecords(columns: string[], rows: string[][]): Record<string, string>[] {
  const normalizedColumns = columns.map((column) => column.trim());

  return rows.map((row) =>
    Object.fromEntries(
      normalizedColumns.map((column, index) => [column, (row[index] ?? "").trim()]),
    ),
  );
}

export function hasDuplicateColumns(columns: string[]): boolean {
  const normalized = columns.map((column) => column.trim().toLowerCase());
  return new Set(normalized).size !== normalized.length;
}
