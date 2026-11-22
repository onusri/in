export type NewsletterCsvRow = {
  email: string;
  source: string;
  consentAt: Date;
  createdAt: Date;
};

function cell(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;

  return `"${safe.replaceAll('"', '""')}"`;
}

export function newsletterCsv(rows: NewsletterCsvRow[]): string {
  const header = ["Email", "Source", "Consent at", "Subscribed at"];
  const lines = rows.map((row) => [
    cell(row.email),
    cell(row.source),
    cell(row.consentAt.toISOString()),
    cell(row.createdAt.toISOString()),
  ]);

  return [header.map(cell).join(","), ...lines.map((line) => line.join(","))].join("\n");
}
