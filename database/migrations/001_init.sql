CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE "color_selections" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "userId" UUID NOT NULL,
    "hexValue" VARCHAR(7) NOT NULL,
    "rgbValue" VARCHAR(15) NOT NULL,
    "name" TEXT DEFAULT 'Untitled Color',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "color_selections_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "color_selections_userId_idx" ON "color_selections"("userId");