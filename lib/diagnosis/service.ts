import "server-only";
import { ApiError } from "@/lib/api/errors";
import { findCropIdBySlug } from "@/lib/db/crops";
import { createDiagnosis } from "@/lib/db/diagnoses";
import { listDiagnosisCandidates } from "@/lib/db/diseases";
import type { PlantPart } from "@/lib/types";
import { DiagnosisServiceError } from "./claude-provider";
import { readValidatedImage } from "./image";
import { getDiagnosisProvider } from "./providers";

/**
 * Business logic for one diagnosis request:
 * validate → load the crop's disease candidates → ask the provider (real model or demo) → persist.
 */
export async function runDiagnosis(input: {
  cropSlug: string;
  affectedPart: PlantPart;
  file: FormDataEntryValue | null;
  clientKey: string;
}) {
  const image = await readValidatedImage(input.file);

  const crop = await findCropIdBySlug(input.cropSlug);
  if (!crop) throw new ApiError(404, "CROP_NOT_FOUND", "The selected crop does not exist.");

  const provider = getDiagnosisProvider();
  const candidates = await listDiagnosisCandidates(crop.id);
  let result;
  try {
    result = await provider.analyze({
      image: { bytes: image.bytes, mimeType: image.mimeType, sha256: image.sha256 },
      crop,
      affectedPart: input.affectedPart,
      candidates,
    });
  } catch (error) {
    if (error instanceof DiagnosisServiceError) {
      console.error("[diagnose]", error.message, error.cause);
      throw new ApiError(503, "DIAGNOSIS_UNAVAILABLE", "The photo could not be analysed right now. Please try again.");
    }
    throw error;
  }

  return createDiagnosis({
    cropId: crop.id,
    diseaseId: result.primary?.diseaseId ?? null,
    confidence: result.primary?.confidence ?? 0,
    alternatives: result.alternatives,
    outcome: result.outcome,
    observation: result.observation?.en ?? null,
    observationHi: result.observation?.hi ?? null,
    isDemo: provider.isDemo,
    provider: provider.id,
    imageName: image.name,
    affectedPart: input.affectedPart,
    clientKey: input.clientKey,
    image: { mimeType: image.mimeType, data: image.bytes as Uint8Array<ArrayBuffer> },
  });
}
