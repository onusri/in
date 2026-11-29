import type { MetadataRoute } from "next";

import { visibleCollectionWhere } from "@/features/catalog/queries";
import { getDb } from "@/lib/db";
import { getSiteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/shop`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/collections`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/custom-design`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/support`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/lookbook`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/shipping-returns`, changeFrequency: "yearly", priority: 0.3 },
  ];

  try {
    const db = getDb();
    const [products, categories, collections] = await Promise.all([
      db.product.findMany({
        where: { status: "PUBLISHED", deletedAt: null },
        select: { slug: true, updatedAt: true },
      }),
      db.category.findMany({
        where: {
          isActive: true,
          deletedAt: null,
          products: { some: { status: "PUBLISHED", deletedAt: null } },
        },
        select: { slug: true, updatedAt: true },
      }),
      db.collection.findMany({
        where: visibleCollectionWhere(),
        select: { slug: true, updatedAt: true },
      }),
    ]);

    return [
      ...staticRoutes,
      ...categories.map((category) => ({
        url: `${siteUrl}/shop/${category.slug}`,
        lastModified: category.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...collections.map((collection) => ({
        url: `${siteUrl}/collections/${collection.slug}`,
        lastModified: collection.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...products.map((product) => ({
        url: `${siteUrl}/product/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ];
  } catch (error) {
    console.error("Sitemap: dynamic routes unavailable", error);
    return staticRoutes;
  }
}
