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
  {
    name: "Necklaces & Golpota",
    slug: "necklaces",
    sortOrder: 1,
    description: "Kesaxun, Dhulbiri, Golpota, and layered gold-tone neckpieces.",
  },
  {
    name: "Earrings & Earcuffs",
    slug: "earrings",
    sortOrder: 2,
    description: "Jhumkas, studs, and silver-toned earcuffs.",
  },
  {
    name: "Bridal Sets",
    slug: "bridal-sets",
    sortOrder: 3,
    description: "Kesaxun, Dhulbiri, and copper bridal sets.",
  },
  {
    name: "Bangles & Bracelets",
    slug: "bangles-bracelets",
    sortOrder: 4,
    description: "Temple, polki, and gold-tone bangles.",
  },
  {
    name: "Rings",
    slug: "rings",
    sortOrder: 5,
    description: "Bridal and everyday rings.",
  },
  {
    name: "Mekhela Sador",
    slug: "mekhela-sador",
    sortOrder: 6,
    description: "Handwoven and bridal Mekhela Sador.",
  },
  {
    name: "Bridal Outfits",
    slug: "bridal-outfits",
    sortOrder: 7,
    description: "Bridal ensembles for the wedding and reception.",
  },
];

const collections = [
  {
    name: "Bridal",
    slug: "bridal",
    description: "Kesaxun-led bridal jewellery and Mekhela Sador for the wedding.",
    isFeatured: true,
  },
  {
    name: "Festive",
    slug: "festive",
    description: "Gold-tone, polki, and silver-toned pieces for celebration.",
    isFeatured: true,
  },
  {
    name: "New Arrivals",
    slug: "new-arrivals",
    description: "The latest additions to the house.",
    isFeatured: false,
  },
  {
    name: "Kesaxun",
    slug: "kesaxun",
    description: "Our signature bridal set - the heart of the Onusri wedding edit.",
    isFeatured: true,
  },
  {
    name: "Dhulbiri",
    slug: "dhulbiri",
    description: "Long, layered gold-tone necklaces for the festive wardrobe.",
    isFeatured: false,
  },
  {
    name: "Golpota",
    slug: "golpota",
    description: "Heritage neckpieces in the Assamese Golpota form.",
    isFeatured: false,
  },
  {
    name: "Silver & Earcuffs",
    slug: "silver-earcuffs",
    description: "Silver-toned earcuffs and everyday Assamese accents.",
    isFeatured: false,
  },
  {
    name: "Copper Bridal Sets",
    slug: "copper-bridal-sets",
    description: "Copper-based bridal sets with a warm, traditional finish.",
    isFeatured: false,
  },
];

const legacyCategorySlugs = ["sarees", "lehengas", "kurta-sets", "dupattas"];
const legacyProductSlugs = [
  "kundan-jhumka-earrings",
  "polki-bangle-set",
  "kundan-choker-set",
  "banarasi-red-lehenga",
  "blue-embroidered-lehenga",
  "black-chanderi-lehenga",
  "emerald-silk-lehenga",
];

const products: SeedProduct[] = [
  {
    slug: "kesaxun-bridal-set",
    title: "Kesaxun Bridal Set",
    shortDescription: "The signature Kesaxun bridal set, finished by hand in Duliajan.",
    description:
      "The Kesaxun bridal set is the heart of the Onusri wedding edit: a layered necklace, matching earrings, and a maang tikka in a warm gold-tone finish with Kundan-style stones and pearls. Made to order for the wedding day.",
    categorySlug: "bridal-sets",
    productType: ProductType.JEWELLERY,
    material: "Gold-tone finish, Kundan-style stones, pearls",
    occasion: "Bridal",
    pricePaise: 8990000,
    compareAtPricePaise: 9990000,
    featured: true,
    madeToOrder: true,
    leadTimeDays: 28,
    optionName: "Set",
    optionValues: ["Necklace, earrings & tikka"],
    images: [
      { url: "/images/lookbook/hero-assamese-bridal.jpg", alt: "Kesaxun bridal set worn with layered gold Assamese jewellery" },
      { url: "/images/products/earrings-kundan-jhumka.jpg", alt: "Kundan jhumka earrings with pearl drops" },
    ],
    collections: ["bridal", "kesaxun"],
  },
  {
    slug: "dhulbiri-gold-necklace",
    title: "Dhulbiri Gold Necklace",
    shortDescription: "A long, layered Dhulbiri necklace for the festive wardrobe.",
    description:
      "The Dhulbiri necklace is a long, layered gold-tone piece with pearl and red-stone detail. It sits over a Mekhela Sador or a festive silk blouse, and is made to be worn beyond the wedding.",
    categorySlug: "necklaces",
    productType: ProductType.JEWELLERY,
    material: "Gold-tone finish, pearls, red-tone stones",
    occasion: "Festive",
    pricePaise: 4590000,
    featured: true,
    madeToOrder: false,
    optionName: "Length",
    optionValues: ["Long"],
    images: [
      { url: "/images/lookbook/hero-assamese-bridal.jpg", alt: "Long layered gold-tone Assamese necklace on a bride" },
      { url: "/images/products/bridal-red-detail.jpg", alt: "Layered bridal necklaces with gold and red detail" },
    ],
    collections: ["festive", "dhulbiri"],
  },
  {
    slug: "golpota-heritage-necklace",
    title: "Golpota Heritage Necklace",
    shortDescription: "A heritage Golpota neckpiece with a warm, traditional finish.",
    description:
      "Golpota is one of the defining forms of Axomiya gohona. This choker-length piece is built around a warm gold-tone finish, with a central pendant and fine stone detail. Style it with a Mekhela Sador for the wedding or the reception.",
    categorySlug: "necklaces",
    productType: ProductType.JEWELLERY,
    material: "Gold-tone finish, stones",
    occasion: "Bridal",
    pricePaise: 3490000,
    featured: false,
    madeToOrder: false,
    optionName: "Length",
    optionValues: ["Choker"],
    images: [
      { url: "/images/products/bridal-red-detail.jpg", alt: "Layered Assamese bridal necklace with gold and red detail" },
    ],
    collections: ["bridal", "golpota"],
  },
  {
    slug: "silver-earcuffs",
    title: "Silver Earcuffs",
    shortDescription: "Silver-toned earcuffs for an easy Assamese accent.",
    description:
      "A pair of silver-toned earcuffs with a fine, hand-finished surface. They sit close to the ear and work with a Mekhela Sador, a simple kurta, or a festive look. Light enough for all-day wear.",
    categorySlug: "earrings",
    productType: ProductType.JEWELLERY,
    material: "Silver-tone finish",
    occasion: "Everyday",
    pricePaise: 890000,
    featured: false,
    madeToOrder: false,
    optionName: "Finish",
    optionValues: ["Silver-tone"],
    images: [
      { url: "/images/products/earrings-kundan-jhumka.jpg", alt: "Kundan jhumka earrings with pearl drops" },
    ],
    collections: ["festive", "new-arrivals", "silver-earcuffs"],
  },
  {
    slug: "copper-bridal-set",
    title: "Copper Bridal Set",
    shortDescription: "A copper-based bridal set with a warm, traditional finish.",
    description:
      "A copper bridal set with a deep, warm finish and hand-set stone detail. The necklace and earrings are made to sit together for the wedding, and separately for the days after. A softer alternative to bright gold-tone.",
    categorySlug: "bridal-sets",
    productType: ProductType.JEWELLERY,
    material: "Copper, stone detail",
    occasion: "Bridal",
    pricePaise: 5990000,
    compareAtPricePaise: 6690000,
    featured: false,
    madeToOrder: true,
    leadTimeDays: 21,
    optionName: "Set",
    optionValues: ["Necklace & earrings"],
    images: [
      { url: "/images/products/bridal-red-detail.jpg", alt: "Copper and red bridal jewellery detail with henna" },
    ],
    collections: ["bridal", "copper-bridal-sets"],
  },
  {
    slug: "ivory-gold-mekhela-sador",
    title: "Ivory & Gold Mekhela Sador",
    shortDescription: "An ivory and gold Mekhela Sador for the wedding and reception.",
    description:
      "An ivory Mekhela Sador with a fine gold woven border and a soft, easy drape. Made to order in Duliajan, with the blouse finished to your measurements. The muted palette is made for a morning wedding or a reception.",
    categorySlug: "mekhela-sador",
    productType: ProductType.OUTFIT,
    material: "Woven silk blend, gold-tone border",
    occasion: "Bridal",
    pricePaise: 6490000,
    featured: true,
    madeToOrder: true,
    leadTimeDays: 21,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [
      { url: "/images/lookbook/hero-assamese-bridal.jpg", alt: "Ivory and gold Mekhela Sador with Assamese bridal jewellery" },
    ],
    collections: ["bridal"],
  },
  {
    slug: "red-bridal-mekhela-sador",
    title: "Red Bridal Mekhela Sador",
    shortDescription: "A red bridal Mekhela Sador with a woven gold border.",
    description:
      "A deep red Mekhela Sador for the wedding, with a woven gold border and a structured drape. Made to order in Duliajan and finished to your measurements. Pair it with Kesaxun or a copper bridal set.",
    categorySlug: "mekhela-sador",
    productType: ProductType.OUTFIT,
    material: "Woven silk blend, gold-tone border",
    occasion: "Bridal",
    pricePaise: 7990000,
    compareAtPricePaise: 8890000,
    featured: true,
    madeToOrder: true,
    leadTimeDays: 21,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [
      { url: "/images/lookbook/bridal-hero.jpg", alt: "Red bridal textile with gold and Kundan detail" },
      { url: "/images/products/bridal-red-detail.jpg", alt: "Close-up of red bridal fabric and jewellery" },
    ],
    collections: ["bridal", "new-arrivals"],
  },
  {
    slug: "temple-gold-bangle",
    title: "Temple Gold Bangle",
    shortDescription: "A temple-inspired gold-tone bangle for everyday wear.",
    description:
      "A single temple-inspired bangle in a warm gold-tone finish, with a fine stone line and a comfortable rounded edge. Wear it alone or layer it with the Polki stack.",
    categorySlug: "bangles-bracelets",
    productType: ProductType.JEWELLERY,
    material: "Gold-tone finish, stones",
    occasion: "Everyday",
    pricePaise: 1290000,
    featured: false,
    madeToOrder: false,
    optionName: "Size",
    optionValues: ["2.4", "2.6"],
    images: [
      { url: "/images/products/bangle-gold-single.jpg", alt: "Gold-tone temple bangle with a fine stone line" },
    ],
    collections: ["festive"],
  },
  {
    slug: "polki-bangle-stack",
    title: "Polki Bangle Stack",
    shortDescription: "A stack of polki bangles in a warm gold-tone finish.",
    description:
      "A set of slim polki bangles with a warm gold-tone finish. Layer the stack together, or wear one as a quiet accent. A festive piece that works with Mekhela Sador and bridal silks.",
    categorySlug: "bangles-bracelets",
    productType: ProductType.JEWELLERY,
    material: "Polki-style stones, gold-tone finish",
    occasion: "Festive",
    pricePaise: 2490000,
    featured: true,
    madeToOrder: false,
    optionName: "Size",
    optionValues: ["2.4", "2.6", "2.8"],
    images: [
      { url: "/images/products/bangles-polki-set.jpg", alt: "Stack of polki bangles in a warm gold-tone finish" },
      { url: "/images/products/bangle-gold-single.jpg", alt: "Single gold-tone bangle with stone detail" },
    ],
    collections: ["festive", "new-arrivals"],
  },
  {
    slug: "bridal-cocktail-ring",
    title: "Bridal Cocktail Ring",
    shortDescription: "A gold-tone cocktail ring with a red stone centre.",
    description:
      "A gold-tone cocktail ring with a red stone centre and fine surround detail. Made for the reception, or to add a little colour to a festive look.",
    categorySlug: "rings",
    productType: ProductType.JEWELLERY,
    material: "Gold-tone finish, red-tone stone",
    occasion: "Bridal",
    pricePaise: 1890000,
    featured: false,
    madeToOrder: false,
    optionName: "Size",
    optionValues: ["12", "14", "16"],
    images: [
      { url: "/images/lookbook/hero-assamese-bridal.jpg", alt: "Gold-tone cocktail ring worn with henna" },
    ],
    collections: ["bridal"],
  },
  {
    slug: "bridal-ensemble",
    title: "Bridal Ensemble",
    shortDescription: "A complete bridal look, made to order in Duliajan.",
    description:
      "A complete bridal ensemble: Mekhela Sador, blouse, and a Kesaxun-inspired jewellery set, planned together so the colours, proportions, and finish work as one. Made to order after a consultation.",
    categorySlug: "bridal-outfits",
    productType: ProductType.OUTFIT,
    material: "Woven silk blend, gold-tone jewellery",
    occasion: "Bridal",
    pricePaise: 9490000,
    featured: false,
    madeToOrder: true,
    leadTimeDays: 35,
    optionName: "Size",
    optionValues: ["S", "M", "L"],
    images: [
      { url: "/images/lookbook/bridal-hero.jpg", alt: "Red and gold bridal ensemble detail" },
      { url: "/images/lookbook/hero-assamese-bridal.jpg", alt: "Bride in an ivory and gold bridal ensemble" },
    ],
    collections: ["bridal", "new-arrivals"],
  },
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

  await prisma.product.updateMany({
    where: { slug: { in: legacyProductSlugs } },
    data: { status: ProductStatus.ARCHIVED }
  });

  await prisma.category.updateMany({
    where: { slug: { in: legacyCategorySlugs } },
    data: { isActive: false }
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

  const mekhela = await prisma.category.findUniqueOrThrow({ where: { slug: "mekhela-sador" } });
  await prisma.sizeGuide.upsert({
    where: { id: "seed-outfit-size-guide" },
    update: {
      name: "Mekhela Sador Size Guide",
      categoryId: mekhela.id,
      rows: [
        { size: "XS", bust: 32, waist: 26, hip: 34 },
        { size: "S", bust: 34, waist: 28, hip: 36 },
        { size: "M", bust: 36, waist: 30, hip: 38 },
        { size: "L", bust: 38, waist: 32, hip: 40 },
        { size: "XL", bust: 40, waist: 34, hip: 42 },
        { size: "XXL", bust: 42, waist: 36, hip: 44 }
      ]
    },
    create: {
      id: "seed-outfit-size-guide",
      name: "Mekhela Sador Size Guide",
      categoryId: mekhela.id,
      unit: "IN",
      notes: "Measurements in inches. Allow 1-2 inches ease. Size chart is provisional until client approval.",
      rows: [
        { size: "XS", bust: 32, waist: 26, hip: 34 },
        { size: "S", bust: 34, waist: 28, hip: 36 },
        { size: "M", bust: 36, waist: 30, hip: 38 },
        { size: "L", bust: 38, waist: 32, hip: 40 },
        { size: "XL", bust: 40, waist: 34, hip: 42 },
        { size: "XXL", bust: 42, waist: 36, hip: 44 }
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

  await prisma.setting.upsert({
    where: { key: "system.announcement" },
    update: {
      value: "10% off selected bridal pieces through 27 November 2026."
    },
    create: {
      key: "system.announcement",
      value: "10% off selected bridal pieces through 27 November 2026.",
      group: "system",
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
