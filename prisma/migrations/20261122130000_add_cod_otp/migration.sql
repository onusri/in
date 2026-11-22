CREATE TABLE "CodOtp" (
    "id" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "cartHash" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "salt" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "verifiedAt" TIMESTAMP(3),
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CodOtp_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CodOtp_phone_cartHash_createdAt_idx" ON "CodOtp"("phone", "cartHash", "createdAt");
CREATE INDEX "CodOtp_cartHash_createdAt_idx" ON "CodOtp"("cartHash", "createdAt");
CREATE INDEX "CodOtp_createdAt_idx" ON "CodOtp"("createdAt");
