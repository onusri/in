import { z } from "zod";

const imageSchema = z.object({
  url: z.string().trim().max(500).default(""),
  alt: z.string().trim().max(160).default(""),
});

const variantSchema = z.object({
  id: z.string().max(64).optional(),
  optionValue: z.string().trim().min(1).max(60),
  sku: z.string().trim().max(64).default(""),
  priceRupees: z.string().trim().min(1).max(20),
  compareAtRupees: z.string().trim().max(20).default(""),
  stock: z.string().trim().max(10),
  lowStockThreshold: z.string().trim().max(10),
  isActive: z.boolean(),
});

export const productInputSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(100).default(""),
  shortDescription: z.string().trim().max(300).default(""),
  description: z.string().trim().max(10_000).default(""),
  categoryId: z.string().trim().min(1).max(64),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  productType: z.enum(["JEWELLERY", "OUTFIT"]),
  brand: z.string().trim().max(80).default(""),
  material: z.string().trim().max(80).default(""),
  occasion: z.string().trim().max(80).default(""),
  seoTitle: z.string().trim().max(70).default(""),
  seoDescription: z.string().trim().max(160).default(""),
  ogImage: z.string().trim().max(500).default(""),
  isFeatured: z.boolean(),
  isMadeToOrder: z.boolean(),
  leadTimeDays: z.string().trim().max(6).default(""),
  optionName: z.string().trim().min(1).max(40),
  images: z.array(imageSchema).max(8),
  variants: z.array(variantSchema).min(1).max(50),
  collectionIds: z.array(z.string().max(64)).max(20).default([]),
});

export type ProductFormInput = z.infer<typeof productInputSchema>;
