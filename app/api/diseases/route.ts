import { searchParamsObject, withErrorHandling } from "@/lib/api/errors";
import { catalogueJson } from "@/lib/api/responses";
import { countDiseasesByCategory, listDiseases } from "@/lib/db/diseases";
import { diseaseListQuerySchema } from "@/lib/validation/schemas";

/** GET /api/diseases?q=&crop=&category=&ids=&limit= — searchable disease catalogue. */
export const GET = withErrorHandling(async (request: Request) => {
  const filters = diseaseListQuerySchema.parse(searchParamsObject(request));
  const [diseases, categoryCounts] = await Promise.all([listDiseases(filters), countDiseasesByCategory(filters.crop)]);
  return catalogueJson({ diseases, categoryCounts });
});
