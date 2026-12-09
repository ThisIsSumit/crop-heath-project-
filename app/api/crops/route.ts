import { searchParamsObject, withErrorHandling } from "@/lib/api/errors";
import { catalogueJson } from "@/lib/api/responses";
import { listCrops } from "@/lib/db/crops";
import { cropListQuerySchema } from "@/lib/validation/schemas";

/** GET /api/crops?q=&category= — crop catalogue with related disease names. */
export const GET = withErrorHandling(async (request: Request) => {
  const filters = cropListQuerySchema.parse(searchParamsObject(request));
  const crops = await listCrops(filters);
  return catalogueJson({ crops });
});
