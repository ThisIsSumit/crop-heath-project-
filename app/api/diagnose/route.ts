import { ApiError, withErrorHandling } from "@/lib/api/errors";
import { getOrCreateClientKey } from "@/lib/api/client-key";
import { privateJson } from "@/lib/api/responses";
import { getDiagnosisProvider } from "@/lib/diagnosis/providers";
import { runDiagnosis } from "@/lib/diagnosis/service";
import { diagnoseFieldsSchema } from "@/lib/validation/schemas";

/** Vision calls can take several seconds; allow up to 60s (the Vercel Hobby ceiling without Fluid compute). */
export const maxDuration = 60;

/**
 * POST /api/diagnose (multipart/form-data: image, cropSlug, affectedPart)
 * Identifies the disease with the configured provider (Gemini or Claude vision, or the labelled demo) and stores the result.
 */
export const POST = withErrorHandling(async (request: Request) => {
  if (!request.headers.get("content-type")?.includes("multipart/form-data")) {
    throw new ApiError(400, "VALIDATION_ERROR", "Send the photo as multipart/form-data.");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    throw new ApiError(400, "VALIDATION_ERROR", "The upload could not be read.");
  }

  const fields = diagnoseFieldsSchema.parse({
    cropSlug: form.get("cropSlug"),
    affectedPart: form.get("affectedPart"),
  });

  const clientKey = await getOrCreateClientKey();
  const diagnosis = await runDiagnosis({ ...fields, file: form.get("image"), clientKey });

  return privateJson({ diagnosis: { id: diagnosis.id } }, { status: 201 });
});

/** GET /api/diagnose → whether scans are analysed by a real model or shown as demo results. */
export const GET = withErrorHandling(async () => {
  const provider = getDiagnosisProvider();
  return privateJson({ provider: { isDemo: provider.isDemo } });
});
