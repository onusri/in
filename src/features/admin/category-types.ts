import type { CategoryState } from "./lib/category-input";

export type AdminCategoryView = "current" | "archived" | "all";

export type AdminCategoryState = CategoryState;

export type AdminCategoryFormPayload = {
  name: string;
  slug: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  sortOrder: string;
  isActive: boolean;
};

export type AdminCategoryEditorData = AdminCategoryFormPayload & {
  id: string;
  archived: boolean;
  productCount: number;
};

export type AdminCategoryListRow = {
  id: string;
  name: string;
  slug: string;
  state: AdminCategoryState;
  sortOrder: number;
  productCount: number;
  updatedAt: Date;
};
