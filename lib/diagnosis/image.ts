import { createHash } from "node:crypto";
import { ApiError } from "@/lib/api/errors";
import { IMAGE_RULES } from "@/lib/validation/schemas";

/** Detects the real image type from its first bytes instead of trusting the browser's MIME type. */
function sniffMime(bytes: Uint8Array): string | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => bytes[i] === b)) return "image/png";
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.subarray(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.subarray(8, 12)) === "WEBP"
  )
    return "image/webp";
  return null;
}

/** Validates an uploaded File and returns its bytes, detected type and hash. */
export async function readValidatedImage(file: FormDataEntryValue | null) {
  if (!file || typeof file === "string") throw new ApiError(400, "IMAGE_MISSING", "Please attach a photo.");
  if (file.size === 0) throw new ApiError(400, "IMAGE_MISSING", "The uploaded file is empty.");
  if (file.size > IMAGE_RULES.maxUploadBytes) {
    throw new ApiError(413, "IMAGE_TOO_LARGE", `The photo must be smaller than ${IMAGE_RULES.maxUploadBytes / 1024 / 1024} MB.`);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const mimeType = sniffMime(bytes);
  if (!mimeType || !(IMAGE_RULES.acceptedMimeTypes as readonly string[]).includes(mimeType)) {
    throw new ApiError(415, "INVALID_IMAGE_TYPE", "Only JPG, PNG and WEBP photos are supported.");
  }

  return {
    bytes,
    mimeType,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    name: sanitizeFileName(file.name),
  };
}

function sanitizeFileName(name: string) {
  const cleaned = name.replace(/[^\p{L}\p{N}._ -]/gu, "").trim().slice(0, 120);
  return cleaned || "photo.jpg";
}
