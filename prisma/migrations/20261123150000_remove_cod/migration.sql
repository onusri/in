-- Remove COD entirely (D-109)

-- AlterEnum
BEGIN;
CREATE TYPE "PaymentMethod_new" AS ENUM ('RAZORPAY');
ALTER TABLE "Order" ALTER COLUMN "paymentMethod" TYPE "PaymentMethod_new" USING ("paymentMethod"::text::"PaymentMethod_new");
ALTER TYPE "PaymentMethod" RENAME TO "PaymentMethod_old";
ALTER TYPE "PaymentMethod_new" RENAME TO "PaymentMethod";
DROP TYPE "public"."PaymentMethod_old";
COMMIT;

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "codFeePaise";

-- DropTable
DROP TABLE "CodOtp";

-- DropTable
DROP TABLE "CodRule";
