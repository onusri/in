export type AdminSizeGuideFormPayload = {
  name: string;
  categoryId: string;
  unit: string;
  notes: string;
  columns: string[];
  rows: string[][];
};

export type AdminSizeGuideEditorData = AdminSizeGuideFormPayload & {
  id: string;
  categoryName: string;
};

export type AdminSizeGuideListRow = {
  id: string;
  name: string;
  categoryId: string | null;
  categoryName: string;
  unit: string;
  rowCount: number;
  updatedAt: Date;
};
