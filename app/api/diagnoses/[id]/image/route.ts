import { notFound, withErrorHandling } from "@/lib/api/errors";
import { getDiagnosisImage } from "@/lib/db/diagnoses";
import { cuidSchema } from "@/lib/validation/schemas";

type Context = { params: Promise<{ id: string }> };

/** GET /api/diagnoses/:id/image — the uploaded photo for a diagnosis. */
export const GET = withErrorHandling(async (_request: Request, { params }: Context) => {
  const id = cuidSchema.parse((await params).id);
  const image = await getDiagnosisImage(id);
  if (!image) throw notFound("Image");
  return new Response(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.mimeType,
      "Cache-Control": "private, max-age=86400, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
