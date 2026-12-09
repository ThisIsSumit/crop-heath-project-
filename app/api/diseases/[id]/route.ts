import { notFound, withErrorHandling } from "@/lib/api/errors";
import { catalogueJson } from "@/lib/api/responses";
import { getDiseaseById } from "@/lib/db/diseases";
import { slugSchema } from "@/lib/validation/schemas";

type Context = { params: Promise<{ id: string }> };

/** GET /api/diseases/:id — full bilingual disease record with symptoms, management and sources. */
export const GET = withErrorHandling(async (_request: Request, { params }: Context) => {
  const id = slugSchema.parse((await params).id);
  const disease = await getDiseaseById(id);
  if (!disease) throw notFound("Disease");
  return catalogueJson({ disease });
});
