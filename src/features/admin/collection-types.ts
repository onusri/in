import type { CollectionState } from "./lib/collection-input";

export type AdminCollectionView = "current" | "archived" | "all";

export type AdminCollectionState = CollectionState;

export type AdminCollectionFormPayload = {
  name: string;
  slug: string;
  description: string;
  heroImage: string;
  isActive: boolean;
  startsAt: string;
  endsAt: string;
};

export type AdminCollectionEditorData = AdminCollectionFormPayload & {
  id: string;
  archived: boolean;
  productCount: number;
};

export type AdminCollectionListRow = {
  id: string;
  name: string;
  slug: string;
  state: AdminCollectionState;
  startsAt: Date | null;
  endsAt: Date | null;
  productCount: number;
  updatedAt: Date;
};
