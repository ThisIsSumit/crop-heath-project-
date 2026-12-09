-- CreateEnum
CREATE TYPE "CropCategory" AS ENUM ('TEMPERATE', 'SUBTROPICAL', 'NUTS_AND_OTHERS');

-- CreateEnum
CREATE TYPE "DiseaseCategory" AS ENUM ('FUNGAL', 'BACTERIAL', 'VIRAL', 'PEST', 'OTHER');

-- CreateEnum
CREATE TYPE "ManagementType" AS ENUM ('CULTURAL', 'BIOLOGICAL', 'CHEMICAL', 'PREVENTION', 'EXPERT');

-- CreateEnum
CREATE TYPE "PlantPart" AS ENUM ('LEAF', 'FRUIT', 'STEM', 'BRANCH', 'ROOT', 'OTHER');

-- CreateTable
CREATE TABLE "Crop" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "hindiName" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "hindiDescription" TEXT NOT NULL,
    "category" "CropCategory" NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "imageCredit" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Crop_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Disease" (
    "id" TEXT NOT NULL,
    "cropId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "hindiName" TEXT NOT NULL,
    "scientificName" TEXT NOT NULL,
    "category" "DiseaseCategory" NOT NULL,
    "description" TEXT NOT NULL,
    "hindiDescription" TEXT NOT NULL,
    "causes" TEXT NOT NULL,
    "hindiCauses" TEXT NOT NULL,
    "affectedParts" "PlantPart"[],
    "imageUrl" TEXT,
    "imageCredit" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Disease_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Symptom" (
    "id" TEXT NOT NULL,
    "diseaseId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "hindiDescription" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Symptom_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Management" (
    "id" TEXT NOT NULL,
    "diseaseId" TEXT NOT NULL,
    "type" "ManagementType" NOT NULL,
    "description" TEXT NOT NULL,
    "hindiDescription" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Management_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Source" (
    "id" TEXT NOT NULL,
    "diseaseId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "organization" TEXT NOT NULL,

    CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Diagnosis" (
    "id" TEXT NOT NULL,
    "cropId" TEXT NOT NULL,
    "diseaseId" TEXT,
    "imageName" TEXT NOT NULL,
    "affectedPart" "PlantPart" NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "isDemo" BOOLEAN NOT NULL DEFAULT true,
    "provider" TEXT NOT NULL DEFAULT 'mock',
    "alternatives" JSONB,
    "clientKey" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Diagnosis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DiagnosisImage" (
    "id" TEXT NOT NULL,
    "diagnosisId" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "data" BYTEA NOT NULL,

    CONSTRAINT "DiagnosisImage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Crop_slug_key" ON "Crop"("slug");

-- CreateIndex
CREATE INDEX "Crop_category_idx" ON "Crop"("category");

-- CreateIndex
CREATE INDEX "Disease_cropId_idx" ON "Disease"("cropId");

-- CreateIndex
CREATE INDEX "Disease_category_idx" ON "Disease"("category");

-- CreateIndex
CREATE INDEX "Symptom_diseaseId_idx" ON "Symptom"("diseaseId");

-- CreateIndex
CREATE INDEX "Management_diseaseId_type_idx" ON "Management"("diseaseId", "type");

-- CreateIndex
CREATE INDEX "Source_diseaseId_idx" ON "Source"("diseaseId");

-- CreateIndex
CREATE INDEX "Diagnosis_clientKey_createdAt_idx" ON "Diagnosis"("clientKey", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "DiagnosisImage_diagnosisId_key" ON "DiagnosisImage"("diagnosisId");

-- AddForeignKey
ALTER TABLE "Disease" ADD CONSTRAINT "Disease_cropId_fkey" FOREIGN KEY ("cropId") REFERENCES "Crop"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Symptom" ADD CONSTRAINT "Symptom_diseaseId_fkey" FOREIGN KEY ("diseaseId") REFERENCES "Disease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Management" ADD CONSTRAINT "Management_diseaseId_fkey" FOREIGN KEY ("diseaseId") REFERENCES "Disease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Source" ADD CONSTRAINT "Source_diseaseId_fkey" FOREIGN KEY ("diseaseId") REFERENCES "Disease"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Diagnosis" ADD CONSTRAINT "Diagnosis_cropId_fkey" FOREIGN KEY ("cropId") REFERENCES "Crop"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Diagnosis" ADD CONSTRAINT "Diagnosis_diseaseId_fkey" FOREIGN KEY ("diseaseId") REFERENCES "Disease"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DiagnosisImage" ADD CONSTRAINT "DiagnosisImage_diagnosisId_fkey" FOREIGN KEY ("diagnosisId") REFERENCES "Diagnosis"("id") ON DELETE CASCADE ON UPDATE CASCADE;
