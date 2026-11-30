-- CreateIndex
CREATE INDEX "Product_title_idx" ON "Product" USING GIN ("title" gin_trgm_ops);

-- CreateIndex
CREATE INDEX "Product_shortDescription_idx" ON "Product" USING GIN ("shortDescription" gin_trgm_ops);
