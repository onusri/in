import { z } from "zod";

export const sizeGuideInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  categoryId: z.string().trim().min(1).max(64),
  unit: z.string().trim().min(1).max(10),
  notes: z.string().trim().max(500).default(""),
  columns: z.array(z.string().trim().min(1).max(30)).min(1).max(8),
  rows: z
    .array(z.array(z.string().trim().max(40)).min(1).max(8))
    .min(1)
    .max(30),
});

export type SizeGuideFormInput = z.infer<typeof sizeGuideInputSchema>;
