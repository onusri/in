export type AdminProductStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type AdminProductType = "JEWELLERY" | "OUTFIT";

export type AdminCategoryOption = {
  id: string;
  name: string;
};

export type AdminCollectionOption = {
  id: string;
  name: string;
};

export type AdminProductImageInput = {
  url: string;
  alt: string;
};

export type AdminProductVariantInput = {
  id?: string;
  optionValue: string;
  sku: string;
  priceRupees: string;
  compareAtRupees: string;
  stock: string;
  lowStockThreshold: string;
  isActive: boolean;
};

export type AdminProductFormPayload = {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  status: AdminProductStatus;
  productType: AdminProductType;
  brand: string;
  material: string;
  occasion: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  isFeatured: boolean;
  isMadeToOrder: boolean;
  leadTimeDays: string;
  optionName: string;
  images: AdminProductImageInput[];
  variants: AdminProductVariantInput[];
  collectionIds: string[];
};

export type AdminProductEditorData = AdminProductFormPayload & {
  id: string;
};
