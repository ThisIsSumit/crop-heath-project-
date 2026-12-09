import "server-only";
import type { Prisma } from "@prisma/client";
import type { DiseaseCategory, DiseaseDetail, DiseaseSummary } from "@/lib/types";
import { prisma } from "./prisma";

export const diseaseSummarySelect = {
  id: true,
  name: true,
  hindiName: true,
  scientificName: true,
  category: true,
  description: true,
  hindiDescription: true,
  imageUrl: true,
  imageCredit: true,
  imageSourceUrl: true,
  affectedParts: true,
  crop: { select: { slug: true, name: true, hindiName: true, imageUrl: true } },
} satisfies Prisma.DiseaseSelect;

type DiseaseSummaryRow = Prisma.DiseaseGetPayload<{ select: typeof diseaseSummarySelect }>;

export function toDiseaseSummary(row: DiseaseSummaryRow): DiseaseSummary {
  return row;
}

export async function listDiseases(filters: {
  q?: string;
  crop?: string;
  category?: DiseaseCategory;
  ids?: string[];
  limit?: number;
}): Promise<DiseaseSummary[]> {
  const where: Prisma.DiseaseWhereInput = {
    ...(filters.crop ? { crop: { slug: filters.crop } } : {}),
    ...(filters.category ? { category: filters.category } : {}),
    ...(filters.ids ? { id: { in: filters.ids } } : {}),
    ...(filters.q
      ? {
          OR: [
            { name: { contains: filters.q, mode: "insensitive" } },
            { hindiName: { contains: filters.q } },
            { scientificName: { contains: filters.q, mode: "insensitive" } },
            { crop: { name: { contains: filters.q, mode: "insensitive" } } },
            { crop: { hindiName: { contains: filters.q } } },
          ],
        }
      : {}),
  };
  const rows = await prisma.disease.findMany({
    where,
    select: diseaseSummarySelect,
    orderBy: [{ crop: { sortOrder: "asc" } }, { name: "asc" }],
    take: filters.limit,
  });
  const list = rows.map(toDiseaseSummary);
  // Keep the caller's order when specific ids were requested (e.g. featured diseases).
  if (filters.ids) list.sort((a, b) => filters.ids!.indexOf(a.id) - filters.ids!.indexOf(b.id));
  return list;
}

/** Number of diseases per category, for filter chips. */
export async function countDiseasesByCategory(crop?: string) {
  const groups = await prisma.disease.groupBy({
    by: ["category"],
    where: crop ? { crop: { slug: crop } } : undefined,
    _count: { _all: true },
  });
  return Object.fromEntries(groups.map((g) => [g.category, g._count._all])) as Partial<Record<DiseaseCategory, number>>;
}

export async function getDiseaseById(id: string): Promise<DiseaseDetail | null> {
  const row = await prisma.disease.findUnique({
    where: { id },
    select: {
      ...diseaseSummarySelect,
      cropId: true,
      causes: true,
      hindiCauses: true,
      symptoms: { select: { id: true, description: true, hindiDescription: true }, orderBy: { sortOrder: "asc" } },
      managements: {
        select: { id: true, type: true, description: true, hindiDescription: true },
        orderBy: [{ type: "asc" }, { sortOrder: "asc" }],
      },
      sources: { select: { id: true, title: true, url: true, organization: true } },
    },
  });
  if (!row) return null;

  const related = await prisma.disease.findMany({
    where: { cropId: row.cropId, id: { not: row.id } },
    select: diseaseSummarySelect,
    orderBy: { name: "asc" },
    take: 6,
  });

  const { cropId: _cropId, ...detail } = row;
  return { ...detail, related: related.map(toDiseaseSummary) };
}

/** Minimal candidate list the diagnosis provider chooses from. */
export async function listDiagnosisCandidates(cropId: string) {
  return prisma.disease.findMany({
    where: { cropId },
    select: {
      id: true,
      name: true,
      scientificName: true,
      affectedParts: true,
      category: true,
      symptoms: { select: { description: true }, orderBy: { sortOrder: "asc" } },
    },
    orderBy: { id: "asc" },
  });
}
