-- AlterEnum: jewellery-only range (D-103)
BEGIN;
CREATE TYPE "ProductType_new" AS ENUM ('JEWELLERY');
ALTER TABLE "Product" ALTER COLUMN "productType" TYPE "ProductType_new" USING ("productType"::text::"ProductType_new");
ALTER TYPE "ProductType" RENAME TO "ProductType_old";
ALTER TYPE "ProductType_new" RENAME TO "ProductType";
DROP TYPE "public"."ProductType_old";
COMMIT;
