import { z } from "zod";

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().max(100).default(""),
  description: z.string().trim().max(500).default(""),
  seoTitle: z.string().trim().max(70).default(""),
  seoDescription: z.string().trim().max(160).default(""),
  sortOrder: z.string().trim().max(3).default("0"),
  isActive: z.boolean(),
});

export type CategoryFormInput = z.infer<typeof categoryInputSchema>;
