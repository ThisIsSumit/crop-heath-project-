import "server-only";
import type { Prisma } from "@prisma/client";
import type { DiagnosisAlternative, DiagnosisListItem, DiagnosisOutcome, DiagnosisReport, PlantPart } from "@/lib/types";
import { getDiseaseById } from "./diseases";
import { prisma } from "./prisma";

const listSelect = {
  id: true,
  createdAt: true,
  affectedPart: true,
  confidence: true,
  isDemo: true,
  outcome: true,
  crop: { select: { slug: true, name: true, hindiName: true } },
  disease: { select: { id: true, name: true, hindiName: true, category: true } },
} satisfies Prisma.DiagnosisSelect;

type ListRow = Prisma.DiagnosisGetPayload<{ select: typeof listSelect }>;

const imageUrlFor = (id: string) => `/api/diagnoses/${id}/image`;

function toListItem(row: ListRow): DiagnosisListItem {
  return { ...row, createdAt: row.createdAt.toISOString(), imageUrl: imageUrlFor(row.id) };
}

export type StoredAlternative = { diseaseId: string; confidence: number };

export async function createDiagnosis(input: {
  cropId: string;
  diseaseId: string | null;
  imageName: string;
  affectedPart: PlantPart;
  confidence: number;
  isDemo: boolean;
  provider: string;
  alternatives: StoredAlternative[];
  outcome: DiagnosisOutcome;
  observation: string | null;
  observationHi: string | null;
  clientKey: string;
  image: { mimeType: string; data: Uint8Array<ArrayBuffer> };
}) {
  return prisma.diagnosis.create({
    data: {
      cropId: input.cropId,
      diseaseId: input.diseaseId,
      imageName: input.imageName,
      affectedPart: input.affectedPart,
      confidence: input.confidence,
      isDemo: input.isDemo,
      provider: input.provider,
      alternatives: input.alternatives,
      outcome: input.outcome,
      observation: input.observation,
      observationHi: input.observationHi,
      clientKey: input.clientKey,
      image: { create: { mimeType: input.image.mimeType, size: input.image.data.byteLength, data: input.image.data } },
    },
    select: { id: true },
  });
}

export async function listDiagnosesForClient(clientKey: string, limit = 12): Promise<DiagnosisListItem[]> {
  const rows = await prisma.diagnosis.findMany({
    where: { clientKey },
    select: listSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return rows.map(toListItem);
}

export async function getDiagnosisReport(id: string, clientKey: string | undefined): Promise<DiagnosisReport | null> {
  const row = await prisma.diagnosis.findUnique({
    where: { id },
    select: { ...listSelect, imageName: true, provider: true, alternatives: true, clientKey: true, observation: true, observationHi: true },
  });
  if (!row) return null;

  const stored = Array.isArray(row.alternatives) ? (row.alternatives as unknown as StoredAlternative[]) : [];
  const altDiseases = stored.length
    ? await prisma.disease.findMany({
        where: { id: { in: stored.map((a) => a.diseaseId) } },
        select: { id: true, name: true, hindiName: true, category: true },
      })
    : [];
  const alternatives: DiagnosisAlternative[] = stored.flatMap((a) => {
    const disease = altDiseases.find((d) => d.id === a.diseaseId);
    return disease ? [{ disease, confidence: a.confidence }] : [];
  });

  const { alternatives: _raw, clientKey: owner, imageName, provider, observation, observationHi, ...rest } = row;
  return {
    ...toListItem(rest),
    imageName,
    provider,
    observation,
    observationHi,
    isOwner: Boolean(clientKey && owner && clientKey === owner),
    diseaseDetail: row.disease ? await getDiseaseById(row.disease.id) : null,
    alternatives,
  };
}

export async function getDiagnosisImage(id: string) {
  return prisma.diagnosisImage.findUnique({ where: { diagnosisId: id }, select: { mimeType: true, data: true } });
}

/** Deletes a diagnosis only if it belongs to this browser. Returns false when nothing matched. */
export async function deleteDiagnosisForClient(id: string, clientKey: string) {
  const result = await prisma.diagnosis.deleteMany({ where: { id, clientKey } });
  return result.count > 0;
}

export async function diagnosisExists(id: string) {
  return (await prisma.diagnosis.count({ where: { id } })) > 0;
}
