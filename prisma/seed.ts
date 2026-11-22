import { config as loadEnv } from "dotenv";

import { AdminRole, PrismaClient, ProductStatus, ProductType } from "@prisma/client";

loadEnv({ path: ".env.local" });
loadEnv();

const prisma = new PrismaClient();

type SeedImage = { url: string; alt: string };

type SeedProduct = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  productType: ProductType;
  material?: string;
  occasion?: string;
  pricePaise: number;
  compareAtPricePaise?: number;
  featured?: boolean;
  madeToOrder?: boolean;
  leadTimeDays?: number;
  optionName: string;
  optionValues: string[];
  images: SeedImage[];
  collections?: string[];
};

const categories = [
  { name: "Necklaces", slug: "necklaces", sortOrder: 1, description: "Kundan, temple and pearl necklaces." },
  { name: "Earrings", slug: "earrings", sortOrder: 2, description: "Jhumkas, studs and statement earrings." },
  { name: "Bangles & Bracelets", slug: "bangles-bracelets", sortOrder: 3, description: "Polki, temple and gold-finish bangles." },
  { name: "Rings", slug: "rings", sortOrder: 4, description: "Statement and everyday rings." },
  { name: "Sarees", slug: "sarees", sortOrder: 5, description: "Handwoven and festive sarees." },
  { name: "Lehengas", slug: "lehengas", sortOrder: 6, description: "Bridal and festive lehengas." },
  { name: "Kurta Sets", slug: "kurta-sets", sortOrder: 7, description: "Easy traditional sets." },
  { name: "Dupattas", slug: "dupattas", sortOrder: 8, description: "Embroidered and woven dupattas." }
];

const collections = [
  { name: "Bridal", slug: "bridal", description: "Heirloom pieces for the big day.", isFeatured: true },
  { name: "Festive", slug: "festive", description: "Celebration-ready colour and sparkle.", isFeatured: true },
  { name: "New Arrivals", slug: "new-arrivals", description: "The latest additions to Onusri.", isFeatured: true }
];

const products: SeedProduct[] = [
  {
    slug: "kundan-jhumka-earrings",
    title: "Kundan Jhumka Earrings",
    shortDescription: "Hand-set Kundan with pearl drops.",
    description:
      "A pair of statement Kundan jhumkas with pearl and emerald-tone drops. Made for bridal and festive occasions.",
    categorySlug: "earrings",
    productType: ProductType.JEWELLERY,
    material: "Kundan, pearls, gold-tone finish",
    occasion: "Bridal",
    pricePaise: 189900,
    compareAtPricePaise: 229900,
    featured: true,
    optionName: "Finish",
    optionValues: ["Gold-tone"],
    images: [{ url: "/images/products/earrings-kundan-jhumka.jpg", alt: "Kundan jhumka earrings with pearl drops" }],
    collections: ["festive", "new-arrivals"]
  },
  {
    slug: "polki-bangle-set",
    title: "Polki Bangle Set",
    shortDescription: "A stack of polki-set bangles.",
    description:
      "A set of slim polki bangles with a warm gold finish. Layer them together or wear one as a subtle statement.",
    categorySlug: "bangles-bracelets",
    productType: ProductType.JEWELLERY,
    material: "Polki, gold-tone finish",
    occasion: "Festive",
    pricePaise: 249900,
    featured: true,
    optionName: "Size",
    optionValues: ["2.4", "2.6", "2.8"],
    images: [
      { url: "/images/products/bangles-polki-set.jpg", alt: "Stack of polki bangles on a neutral background" },
      { url: "/images/products/bangle-gold-single.jpg", alt: "Single gold-tone bangle with stones" }
    ],
    collections: ["festive", "new-arrivals"]
  },
  {
    slug: "temple-gold-bangle",
    title: "Temple Gold Bangle",
    shortDescription: "Classic temple-inspired gold bangle.",
    description: "A single temple-inspired bangle with a fine stone line. Designed to be worn every day.",
    categorySlug: "bangles-bracelets",
    productType: ProductType.JEWELLERY,
    material: "Gold-tone finish, stones",
    occasion: "Everyday",
    pricePaise: 129900,
    optionName: "Size",
    optionValues: ["2.4", "2.6"],
    images: [{ url: "/images/products/bangle-gold-single.jpg", alt: "Gold-tone temple bangle" }],
    collections: ["festive"]
  },
  {
    slug: "kundan-choker-set",
    title: "Kundan Choker Set",
    shortDescription: "Kundan choker with matching earrings.",
    description:
      "A bridal Kundan choker with matching earrings, finished with pearls. An heirloom silhouette for the wedding day.",
    categorySlug: "necklaces",
    productType: ProductType.JEWELLERY,
    material: "Kundan, pearls, gold-tone finish",
    occasion: "Bridal",
    pricePaise: 349900,
    compareAtPricePaise: 399900,
    featured: true,
    optionName: "Length",
    optionValues: ["Choker"],
    images: [{ url: "/images/products/necklace-kundan-set.jpg", alt: "Kundan choker and earrings set" }],
    collections: ["bridal", "new-arrivals"]
  },
  {
    slug: "banarasi-red-lehenga",
    title: "Banarasi Red Lehenga",
    shortDescription: "Handwoven Banarasi silk with zari.",
    description:
      "A handwoven Banarasi silk lehenga in a deep red, paired with a black lace blouse and a heavily worked border. Made to order for bridal and festive wear.",
    categorySlug: "lehengas",
    productType: ProductType.OUTFIT,
    material: "Banarasi silk, zari",
    occasion: "Bridal",
    pricePaise: 599900,
    featured: true,
    madeToOrder: true,
    leadTimeDays: 21,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [
      { url: "/images/products/lehenga-banarasi-red.jpg", alt: "Red Banarasi lehenga on a model" },
      { url: "/images/products/bridal-red-detail.jpg", alt: "Close-up of red bridal embroidery and jewellery" }
    ],
    collections: ["bridal", "new-arrivals"]
  },
  {
    slug: "blue-embroidered-lehenga",
    title: "Blue Embroidered Lehenga",
    shortDescription: "Indigo lehenga with a statement border.",
    description:
      "An indigo lehenga with graphic embroidery and a contrast border, finished with a structured cropped blouse. Made to order.",
    categorySlug: "lehengas",
    productType: ProductType.OUTFIT,
    material: "Silk blend, embroidery",
    occasion: "Festive",
    pricePaise: 499900,
    madeToOrder: true,
    leadTimeDays: 14,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [{ url: "/images/products/lehenga-blue-embroidered.jpg", alt: "Blue embroidered lehenga on a model" }],
    collections: ["festive", "new-arrivals"]
  },
  {
    slug: "black-chanderi-lehenga",
    title: "Black Chanderi Lehenga",
    shortDescription: "Quiet black chanderi with a woven border.",
    description:
      "A restrained chanderi lehenga in black with a woven border and a soft, easy drape. Made to order.",
    categorySlug: "lehengas",
    productType: ProductType.OUTFIT,
    material: "Chanderi silk",
    occasion: "Festive",
    pricePaise: 449900,
    madeToOrder: true,
    leadTimeDays: 14,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [{ url: "/images/products/lehenga-black-chanderi.jpg", alt: "Black chanderi lehenga on a model" }],
    collections: ["new-arrivals"]
  },
  {
    slug: "emerald-silk-lehenga",
    title: "Emerald Silk Lehenga",
    shortDescription: "Emerald silk with a printed border.",
    description:
      "An emerald silk lehenga with a patterned blouse and a bold contrast border. Made to order.",
    categorySlug: "lehengas",
    productType: ProductType.OUTFIT,
    material: "Silk, print",
    occasion: "Festive",
    pricePaise: 549900,
    madeToOrder: true,
    leadTimeDays: 18,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [{ url: "/images/products/lehenga-emerald.jpg", alt: "Emerald silk lehenga on a model" }],
    collections: ["festive"]
  }
];

function skuFor(slug: string, value: string): string {
  return `ONU-${slug}-${value}`.toUpperCase().replace(/[^A-Z0-9]+/g, "-");
}

async function seedProduct(product: SeedProduct) {
  const category = await prisma.category.findUniqueOrThrow({
    where: { slug: product.categorySlug },
  });

  const imageData = product.images.map((image, index) => ({
    filePath: image.url,
    url: image.url,
    alt: image.alt,
    position: index,
    isPrimary: index === 0,
  }));

  const saved = await prisma.product.upsert({
    where: { slug: product.slug },
    update: {
      title: product.title,
      shortDescription: product.shortDescription,
      description: product.description,
      categoryId: category.id,
      status: ProductStatus.PUBLISHED,
      productType: product.productType,
      material: product.material,
      occasion: product.occasion,
      isFeatured: product.featured ?? false,
      isMadeToOrder: product.madeToOrder ?? false,
      leadTimeDays: product.leadTimeDays,
      images: { deleteMany: {}, create: imageData }
    },
    create: {
      slug: product.slug,
      title: product.title,
      shortDescription: product.shortDescription,
      description: product.description,
      categoryId: category.id,
      status: ProductStatus.PUBLISHED,
      productType: product.productType,
      material: product.material,
      occasion: product.occasion,
      isFeatured: product.featured ?? false,
      isMadeToOrder: product.madeToOrder ?? false,
      leadTimeDays: product.leadTimeDays,
      images: { create: imageData }
    }
  });

  const option = await prisma.productOption.upsert({
    where: { productId_name: { productId: saved.id, name: product.optionName } },
    update: {},
    create: { productId: saved.id, name: product.optionName }
  });

  for (const [index, value] of product.optionValues.entries()) {
    const optionValue = await prisma.productOptionValue.upsert({
      where: { optionId_value: { optionId: option.id, value } },
      update: { position: index },
      create: { optionId: option.id, value, position: index }
    });

    const variant = await prisma.productVariant.upsert({
      where: { sku: skuFor(product.slug, value) },
      update: {
        pricePaise: product.pricePaise,
        compareAtPricePaise: product.compareAtPricePaise,
        isActive: true
      },
      create: {
        productId: saved.id,
        sku: skuFor(product.slug, value),
        pricePaise: product.pricePaise,
        compareAtPricePaise: product.compareAtPricePaise,
        inventory: {
          create: {
            quantity: product.productType === ProductType.OUTFIT ? 6 : 12,
            lowStockThreshold: 2
          }
        }
      }
    });

    await prisma.variantOptionValue.upsert({
      where: {
        variantId_optionValueId: { variantId: variant.id, optionValueId: optionValue.id }
      },
      update: {},
      create: { variantId: variant.id, optionValueId: optionValue.id }
    });
  }

  for (const collectionSlug of product.collections ?? []) {
    const collection = await prisma.collection.findUnique({ where: { slug: collectionSlug } });
    if (collection) {
      await prisma.productCollection.upsert({
        where: {
          productId_collectionId: { productId: saved.id, collectionId: collection.id }
        },
        update: {},
        create: { productId: saved.id, collectionId: collection.id }
      });
    }
  }

  return saved;
}

async function main() {
  // Remove the early placeholder products from the first seed (dev only).
  await prisma.product.deleteMany({
    where: { slug: { in: ["kundan-choker", "banarasi-silk-saree"] } }
  });

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        sortOrder: category.sortOrder,
        isActive: true
      },
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        sortOrder: category.sortOrder
      }
    });
  }

  for (const collection of collections) {
    await prisma.collection.upsert({
      where: { slug: collection.slug },
      update: {
        name: collection.name,
        description: collection.description,
        isFeatured: collection.isFeatured,
        isActive: true
      },
      create: {
        name: collection.name,
        slug: collection.slug,
        description: collection.description,
        isFeatured: collection.isFeatured
      }
    });
  }

  for (const product of products) {
    await seedProduct(product);
  }

  const lehengas = await prisma.category.findUniqueOrThrow({ where: { slug: "lehengas" } });
  await prisma.sizeGuide.upsert({
    where: { id: "seed-outfit-size-guide" },
    update: {
      categoryId: lehengas.id,
      rows: [
        { size: "S", bust: 34, waist: 28, hip: 36 },
        { size: "M", bust: 36, waist: 30, hip: 38 },
        { size: "L", bust: 38, waist: 32, hip: 40 }
      ]
    },
    create: {
      id: "seed-outfit-size-guide",
      name: "Outfit Size Guide",
      categoryId: lehengas.id,
      unit: "IN",
      notes: "Measurements in inches. Allow 1–2 inches ease.",
      rows: [
        { size: "S", bust: 34, waist: 28, hip: 36 },
        { size: "M", bust: 36, waist: 30, hip: 38 },
        { size: "L", bust: 38, waist: 32, hip: 40 }
      ]
    }
  });

  await prisma.adminUser.upsert({
    where: { email: "owner@onusri.test" },
    update: {},
    create: { email: "owner@onusri.test", name: "Onusri Owner", role: AdminRole.OWNER }
  });

  await prisma.setting.upsert({
    where: { key: "store.name" },
    update: {},
    create: {
      key: "store.name",
      value: "Onusri",
      group: "store",
      type: "string",
      isPublic: true
    }
  });

  const existingZone = await prisma.shippingZone.findFirst({ where: { name: "Pan-India" } });
  if (!existingZone) {
    await prisma.shippingZone.create({
      data: {
        name: "Pan-India",
        pincodes: [],
        rates: {
          create: [{ minOrderPaise: 0, ratePaise: 9900, freeAbovePaise: 199900, slaDays: 5 }]
        }
      }
    });
  }

  const existingCod = await prisma.codRule.findFirst({ where: { name: "Default COD" } });
  if (!existingCod) {
    await prisma.codRule.create({
      data: {
        name: "Default COD",
        pincodes: [],
        feePaise: 4900,
        capPaise: 1000000,
        otpRequired: true
      }
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
