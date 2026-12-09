-- CreateEnum
CREATE TYPE "DiagnosisOutcome" AS ENUM ('MATCH', 'NO_MATCH', 'HEALTHY', 'UNCLEAR_PHOTO', 'NO_RECORDS');

-- AlterTable
ALTER TABLE "Diagnosis" ADD COLUMN     "observation" TEXT,
ADD COLUMN     "observationHi" TEXT,
ADD COLUMN     "outcome" "DiagnosisOutcome";
