import { z } from "zod";

export const collectionInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().max(100).default(""),
  description: z.string().trim().max(500).default(""),
  heroImage: z.string().trim().max(500).default(""),
  isActive: z.boolean(),
  startsAt: z.string().trim().max(10).default(""),
  endsAt: z.string().trim().max(10).default(""),
});

export type CollectionFormInput = z.infer<typeof collectionInputSchema>;
