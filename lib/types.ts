/**
 * Data transfer types shared by the API routes (server) and UI (client).
 * Every record carries both languages; the UI picks one with `useLanguage().l()`.
 */

export const CROP_CATEGORIES = ["TEMPERATE", "SUBTROPICAL", "NUTS_AND_OTHERS"] as const;
export type CropCategory = (typeof CROP_CATEGORIES)[number];

export const DISEASE_CATEGORIES = ["FUNGAL", "BACTERIAL", "VIRAL", "PEST", "OTHER"] as const;
export type DiseaseCategory = (typeof DISEASE_CATEGORIES)[number];

export const PLANT_PARTS = ["LEAF", "FRUIT", "STEM", "BRANCH", "ROOT", "OTHER"] as const;
export type PlantPart = (typeof PLANT_PARTS)[number];

export const MANAGEMENT_TYPES = ["CULTURAL", "BIOLOGICAL", "CHEMICAL", "PREVENTION", "EXPERT"] as const;
export type ManagementType = (typeof MANAGEMENT_TYPES)[number];

export type CropRef = { slug: string; name: string; hindiName: string };

export type DiseaseRef = {
  id: string;
  name: string;
  hindiName: string;
  category: DiseaseCategory;
};

export type CropSummary = CropRef & {
  id: string;
  description: string;
  hindiDescription: string;
  category: CropCategory;
  imageUrl: string;
  imageCredit: string | null;
  imageSourceUrl: string | null;
  diseaseCount: number;
  diseases: DiseaseRef[];
};

export type DiseaseSummary = DiseaseRef & {
  scientificName: string;
  description: string;
  hindiDescription: string;
  imageUrl: string | null;
  imageCredit: string | null;
  imageSourceUrl: string | null;
  affectedParts: PlantPart[];
  crop: CropRef & { imageUrl: string };
};

export type CropDetail = CropSummary & { diseaseList: DiseaseSummary[] };

export type BilingualItem = { id: string; description: string; hindiDescription: string };
export type ManagementItem = BilingualItem & { type: ManagementType };
export type SourceItem = { id: string; title: string; url: string; organization: string };

export type DiseaseDetail = DiseaseSummary & {
  causes: string;
  hindiCauses: string;
  symptoms: BilingualItem[];
  managements: ManagementItem[];
  sources: SourceItem[];
  related: DiseaseSummary[];
};

export type DiagnosisAlternative = { disease: DiseaseRef; confidence: number };

export const DIAGNOSIS_OUTCOMES = ["MATCH", "NO_MATCH", "HEALTHY", "UNCLEAR_PHOTO", "NO_RECORDS"] as const;
export type DiagnosisOutcome = (typeof DIAGNOSIS_OUTCOMES)[number];

export type DiagnosisListItem = {
  id: string;
  createdAt: string;
  affectedPart: PlantPart;
  confidence: number;
  isDemo: boolean;
  /** Null only on rows saved before outcomes were recorded; derive from `disease` then. */
  outcome: DiagnosisOutcome | null;
  imageUrl: string;
  crop: CropRef;
  disease: DiseaseRef | null;
};

export type DiagnosisReport = DiagnosisListItem & {
  imageName: string;
  provider: string;
  isOwner: boolean;
  diseaseDetail: DiseaseDetail | null;
  alternatives: DiagnosisAlternative[];
  /** What the model saw, in both languages. Null for demo results. */
  observation: string | null;
  observationHi: string | null;
};

/** Error body returned by every API route. `code` maps to a translated message. */
export type ApiErrorBody = {
  error: { code: ApiErrorCode; message: string; details?: unknown };
};

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "INVALID_IMAGE_TYPE"
  | "IMAGE_TOO_LARGE"
  | "IMAGE_MISSING"
  | "CROP_NOT_FOUND"
  | "NOT_FOUND"
  | "FORBIDDEN"
  | "DB_UNAVAILABLE"
  | "DIAGNOSIS_UNAVAILABLE"
  | "INTERNAL_ERROR";
