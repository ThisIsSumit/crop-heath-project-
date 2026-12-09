import { notFound, withErrorHandling } from "@/lib/api/errors";
import { catalogueJson } from "@/lib/api/responses";
import { getCropBySlug } from "@/lib/db/crops";
import { slugSchema } from "@/lib/validation/schemas";

type Context = { params: Promise<{ slug: string }> };

/** GET /api/crops/:slug — one crop with its documented diseases. */
export const GET = withErrorHandling(async (_request: Request, { params }: Context) => {
  const slug = slugSchema.parse((await params).slug);
  const crop = await getCropBySlug(slug);
  if (!crop) throw notFound("Crop");
  return catalogueJson({ crop });
});
