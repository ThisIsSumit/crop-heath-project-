"use client";

import { IMAGE_RULES } from "@/lib/validation/schemas";

export type PhotoProblem = "type" | "size" | "read";

/** Checks type (MIME or extension) and size of a photo the user picked. */
export function checkPhoto(file: File): PhotoProblem | null {
  const name = file.name.toLowerCase();
  const typeOk =
    (IMAGE_RULES.acceptedMimeTypes as readonly string[]).includes(file.type) ||
    (file.type === "" && IMAGE_RULES.acceptedExtensions.some((ext) => name.endsWith(ext)));
  if (!typeOk) return "type";
  if (file.size > IMAGE_RULES.maxOriginalBytes) return "size";
  if (file.size === 0) return "read";
  return null;
}

/**
 * Resizes the photo in the browser to at most 1600 px on the long edge (JPEG),
 * which keeps uploads fast on mobile data and under serverless body limits.
 * Falls back to the original file when resizing is not possible.
 */
export async function prepareUpload(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, IMAGE_RULES.maxDimension / Math.max(bitmap.width, bitmap.height));
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    if (!blob) throw new Error("Encoding failed");

    if (blob.size >= file.size && file.size <= IMAGE_RULES.maxUploadBytes) return file;
    const baseName = file.name.replace(/\.[^.]+$/, "") || "photo";
    return new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
  } catch {
    if (file.size <= IMAGE_RULES.maxUploadBytes) return file;
    throw new Error("PHOTO_TOO_LARGE_TO_PROCESS");
  }
}
