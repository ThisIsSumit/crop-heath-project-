import { withErrorHandling } from "@/lib/api/errors";
import { readClientKey } from "@/lib/api/client-key";
import { privateJson } from "@/lib/api/responses";
import { listDiagnosesForClient } from "@/lib/db/diagnoses";

/** GET /api/diagnoses — this browser's recent scans (anonymous cookie, no account). */
export const GET = withErrorHandling(async () => {
  const clientKey = await readClientKey();
  const diagnoses = clientKey ? await listDiagnosesForClient(clientKey) : [];
  return privateJson({ diagnoses });
});
