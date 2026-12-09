import { z } from "zod";
import { CROP_CATEGORIES, DISEASE_CATEGORIES, PLANT_PARTS } from "@/lib/types";

/** Upload rules shared by the browser form and the API. */
export const IMAGE_RULES = {
  /** Largest original photo the browser accepts before compressing it. */
  maxOriginalBytes: 15 * 1024 * 1024,
  /** Largest body the API accepts. Vercel rejects request bodies over 4.5 MB, so keep headroom for the form fields. */
  maxUploadBytes: 4 * 1024 * 1024,
  acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"] as const,
  acceptedExtensions: [".jpg", ".jpeg", ".png", ".webp"] as const,
  /** Longest edge after in-browser resizing. */
  maxDimension: 1600,
};

const optionalTrimmed = z
  .string()
  .trim()
  .max(80)
  .optional()
  .transform((v) => (v ? v : undefined));

export const cropListQuerySchema = z.object({
  q: optionalTrimmed,
  category: z.enum(CROP_CATEGORIES).optional(),
});

export const diseaseListQuerySchema = z.object({
  q: optionalTrimmed,
  crop: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/)
    .max(60)
    .optional(),
  category: z.enum(DISEASE_CATEGORIES).optional(),
  ids: z
    .string()
    .trim()
    .max(600)
    .optional()
    .transform((v) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 24) : undefined)),
  limit: z.coerce.number().int().min(1).max(100).optional(),
});

export const slugSchema = z.string().trim().regex(/^[a-z0-9-]+$/).max(80);
export const cuidSchema = z.string().trim().regex(/^[a-z0-9]{20,40}$/);

/** Text fields of the multipart diagnose request (the file is validated separately). */
export const diagnoseFieldsSchema = z.object({
  cropSlug: slugSchema,
  affectedPart: z.enum(PLANT_PARTS),
});
