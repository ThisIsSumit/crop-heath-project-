import { ApiError, notFound, withErrorHandling } from "@/lib/api/errors";
import { readClientKey } from "@/lib/api/client-key";
import { privateJson } from "@/lib/api/responses";
import { deleteDiagnosisForClient, diagnosisExists, getDiagnosisReport } from "@/lib/db/diagnoses";
import { cuidSchema } from "@/lib/validation/schemas";

type Context = { params: Promise<{ id: string }> };

/** GET /api/diagnoses/:id — full diagnosis report. Anyone with the link can view it. */
export const GET = withErrorHandling(async (_request: Request, { params }: Context) => {
  const id = cuidSchema.parse((await params).id);
  const diagnosis = await getDiagnosisReport(id, await readClientKey());
  if (!diagnosis) throw notFound("Diagnosis");
  return privateJson({ diagnosis });
});

/** DELETE /api/diagnoses/:id — removes a scan; only the browser that created it may do so. */
export const DELETE = withErrorHandling(async (_request: Request, { params }: Context) => {
  const id = cuidSchema.parse((await params).id);
  const clientKey = await readClientKey();
  if (clientKey && (await deleteDiagnosisForClient(id, clientKey))) return new Response(null, { status: 204 });
  if (!(await diagnosisExists(id))) throw notFound("Diagnosis");
  throw new ApiError(403, "FORBIDDEN", "You can only delete scans made on this device.");
});
