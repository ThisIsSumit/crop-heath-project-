import "server-only";
import type { Prisma } from "@prisma/client";
import type { CropCategory, CropDetail, CropSummary } from "@/lib/types";
import { diseaseSummarySelect, toDiseaseSummary } from "./diseases";
import { prisma } from "./prisma";

const cropSummarySelect = {
  id: true,
  slug: true,
  name: true,
  hindiName: true,
  description: true,
  hindiDescription: true,
  category: true,
  imageUrl: true,
  imageCredit: true,
  imageSourceUrl: true,
  diseases: { select: { id: true, name: true, hindiName: true, category: true }, orderBy: { name: "asc" } },
} satisfies Prisma.CropSelect;

type CropSummaryRow = Prisma.CropGetPayload<{ select: typeof cropSummarySelect }>;

function toCropSummary(row: CropSummaryRow): CropSummary {
  return { ...row, diseaseCount: row.diseases.length };
}

export async function listCrops(filters: { q?: string; category?: CropCategory }): Promise<CropSummary[]> {
  const where: Prisma.CropWhereInput = {
    ...(filters.category ? { category: filters.category } : {}),
    ...(filters.q
      ? {
          OR: [
            { name: { contains: filters.q, mode: "insensitive" } },
            { hindiName: { contains: filters.q } },
            { slug: { contains: filters.q.toLowerCase() } },
          ],
        }
      : {}),
  };
  const rows = await prisma.crop.findMany({ where, select: cropSummarySelect, orderBy: { sortOrder: "asc" } });
  return rows.map(toCropSummary);
}

export async function getCropBySlug(slug: string): Promise<CropDetail | null> {
  const row = await prisma.crop.findUnique({
    where: { slug },
    select: {
      ...cropSummarySelect,
      diseases: { select: diseaseSummarySelect, orderBy: { name: "asc" } },
    },
  });
  if (!row) return null;
  const diseaseList = row.diseases.map(toDiseaseSummary);
  return {
    ...row,
    diseaseCount: diseaseList.length,
    diseases: diseaseList.map(({ id, name, hindiName, category }) => ({ id, name, hindiName, category })),
    diseaseList,
  };
}

export async function findCropIdBySlug(slug: string) {
  return prisma.crop.findUnique({ where: { slug }, select: { id: true, slug: true, name: true } });
}
