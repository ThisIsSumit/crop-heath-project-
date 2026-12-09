import type { DiagnosisOutcome, DiseaseCategory, PlantPart } from "@/lib/types";

/** A disease the provider may return, limited to the diseases seeded for the chosen crop. */
export type DiagnosisCandidate = {
  id: string;
  name: string;
  scientificName: string;
  affectedParts: PlantPart[];
  category: DiseaseCategory;
  /** Documented symptoms (English), from the database. */
  symptoms: { description: string }[];
};

export type DiagnosisInput = {
  image: { bytes: Uint8Array; mimeType: string; sha256: string };
  crop: { id: string; slug: string; name: string };
  affectedPart: PlantPart;
  candidates: DiagnosisCandidate[];
};

export type DiagnosisPrediction = { diseaseId: string; confidence: number };

export type DiagnosisOutput = {
  outcome: DiagnosisOutcome;
  /** Best match. Present only when outcome is MATCH. */
  primary: DiagnosisPrediction | null;
  alternatives: DiagnosisPrediction[];
  /** Short description of the visible signs in English and Hindi. Null when the provider does not look at the photo. */
  observation: { en: string; hi: string } | null;
};

/**
 * Contract every diagnosis engine implements. A provider maps what it sees to the
 * disease ids in the database; the API route and UI do not change between providers.
 */
export interface DiagnosisProvider {
  readonly id: string;
  /** True when results are simulated and must be labelled as a demonstration. */
  readonly isDemo: boolean;
  analyze(input: DiagnosisInput): Promise<DiagnosisOutput>;
}
