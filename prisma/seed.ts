import { config as loadEnv } from "dotenv";

import { AdminRole, PrismaClient, ProductStatus, ProductType } from "@prisma/client";

loadEnv({ path: ".env.local" });
loadEnv();

const prisma = new PrismaClient();

async function main() {
  const necklaces = await prisma.category.upsert({
    where: { slug: "necklaces" },
    update: {},
    create: {
      name: "Necklaces",
      slug: "necklaces",
      description: "Kundan, temple and pearl necklaces.",
      sortOrder: 1,
    },
  });

  const lehengas = await prisma.category.upsert({
    where: { slug: "lehengas" },
    update: {},
    create: {
      name: "Lehengas",
      slug: "lehengas",
      description: "Bridal and festive lehengas.",
      sortOrder: 2,
    },
  });

  const bridal = await prisma.collection.upsert({
    where: { slug: "bridal" },
    update: {},
    create: {
      name: "Bridal",
      slug: "bridal",
      description: "Heirloom pieces for the big day.",
      isFeatured: true,
    },
  });

  const choker = await prisma.product.upsert({
    where: { slug: "kundan-choker" },
    update: {},
    create: {
      title: "Kundan Choker",
      slug: "kundan-choker",
      shortDescription: "Hand-set Kundan stones with a pearl drop.",
      description: "A classic Kundan choker with pearl drops, crafted for bridal and festive wear.",
      categoryId: necklaces.id,
      status: ProductStatus.PUBLISHED,
      productType: ProductType.JEWELLERY,
      material: "Kundan, pearls, gold-tone finish",
      occasion: "Bridal",
      isFeatured: true,
      options: {
        create: [
          {
            name: "Length",
            position: 0,
            values: { create: [{ value: "Choker", position: 0 }] },
          },
        ],
      },
      images: {
        create: [
          {
            filePath: "seed/kundan-choker",
            url: "/images/placeholder.svg",
            alt: "Kundan choker with pearl drop",
            isPrimary: true,
            position: 0,
          },
        ],
      },
    },
  });

  const chokerOption = await prisma.productOption.findFirstOrThrow({
    where: { productId: choker.id, name: "Length" },
  });
  const chokerValue = await prisma.productOptionValue.findFirstOrThrow({
    where: { optionId: chokerOption.id },
  });

  const chokerVariant = await prisma.productVariant.upsert({
    where: { sku: "ONU-KC-001" },
    update: {},
    create: {
      productId: choker.id,
      sku: "ONU-KC-001",
      pricePaise: 249900,
      inventory: { create: { quantity: 10, lowStockThreshold: 3 } },
    },
  });

  await prisma.variantOptionValue.upsert({
    where: {
      variantId_optionValueId: {
        variantId: chokerVariant.id,
        optionValueId: chokerValue.id,
      },
    },
    update: {},
    create: { variantId: chokerVariant.id, optionValueId: chokerValue.id },
  });

  await prisma.productCollection.upsert({
    where: { productId_collectionId: { productId: choker.id, collectionId: bridal.id } },
    update: {},
    create: { productId: choker.id, collectionId: bridal.id },
  });

  const saree = await prisma.product.upsert({
    where: { slug: "banarasi-silk-saree" },
    update: {},
    create: {
      title: "Banarasi Silk Saree",
      slug: "banarasi-silk-saree",
      shortDescription: "Woven silk with a traditional zari border.",
      description: "A handwoven Banarasi silk saree with a traditional zari border.",
      categoryId: lehengas.id,
      status: ProductStatus.PUBLISHED,
      productType: ProductType.OUTFIT,
      material: "Silk, zari",
      occasion: "Festive",
      isMadeToOrder: true,
      leadTimeDays: 14,
      options: {
        create: [
          {
            name: "Size",
            position: 0,
            values: {
              create: [
                { value: "S", position: 0 },
                { value: "M", position: 1 },
                { value: "L", position: 2 },
              ],
            },
          },
        ],
      },
      images: {
        create: [
          {
            filePath: "seed/banarasi-saree",
            url: "/images/placeholder.svg",
            alt: "Banarasi silk saree",
            isPrimary: true,
            position: 0,
          },
        ],
      },
    },
  });

  const sizeOption = await prisma.productOption.findFirstOrThrow({
    where: { productId: saree.id, name: "Size" },
  });
  const sizes = await prisma.productOptionValue.findMany({
    where: { optionId: sizeOption.id },
    orderBy: { position: "asc" },
  });

  for (const size of sizes) {
    const variant = await prisma.productVariant.upsert({
      where: { sku: `ONU-BSS-${size.value}` },
      update: {},
      create: {
        productId: saree.id,
        sku: `ONU-BSS-${size.value}`,
        pricePaise: 499900,
        inventory: { create: { quantity: 5, lowStockThreshold: 2 } },
      },
    });

    await prisma.variantOptionValue.upsert({
      where: {
        variantId_optionValueId: { variantId: variant.id, optionValueId: size.id },
      },
      update: {},
      create: { variantId: variant.id, optionValueId: size.id },
    });
  }

  await prisma.sizeGuide.upsert({
    where: { id: "seed-outfit-size-guide" },
    update: {},
    create: {
      id: "seed-outfit-size-guide",
      name: "Outfit Size Guide",
      categoryId: lehengas.id,
      unit: "IN",
      notes: "Measurements in inches. Allow 1–2 inches ease.",
      rows: [
        { size: "S", bust: 34, waist: 28, hip: 36 },
        { size: "M", bust: 36, waist: 30, hip: 38 },
        { size: "L", bust: 38, waist: 32, hip: 40 },
      ],
    },
  });

  await prisma.adminUser.upsert({
    where: { email: "owner@onusri.test" },
    update: {},
    create: {
      email: "owner@onusri.test",
      name: "Onusri Owner",
      role: AdminRole.OWNER,
    },
  });

  await prisma.setting.upsert({
    where: { key: "store.name" },
    update: {},
    create: {
      key: "store.name",
      value: "Onusri",
      group: "store",
      type: "string",
      isPublic: true,
    },
  });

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
