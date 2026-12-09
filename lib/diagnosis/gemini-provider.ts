import "server-only";
import { GoogleGenAI } from "@google/genai";
import type { DiagnosisInput, DiagnosisOutput, DiagnosisProvider } from "./types";
import { buildPrompt, DiagnosisServiceError, MAX_BASE64_BYTES, ResultSchema, SYSTEM_PROMPT, toDiagnosisOutput } from "./vision-common";

/**
 * Real image identification with Google's Gemini models, which offer a free tier
 * (a free API key from Google AI Studio, with daily request limits).
 * Prompt, schema and result checks are shared with the other vision providers.
 */

const MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";

/**
 * Plain JSON schema for the answer. diseaseId uses an empty string instead of
 * null to stay inside the schema subset the API enforces.
 */
const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    outcome: {
      type: "string",
      enum: ["MATCH", "NO_MATCH", "HEALTHY", "UNCLEAR_PHOTO"],
      description: ResultSchema.shape.outcome.description,
    },
    diseaseId: { type: "string", description: "The id of the best matching listed disease for MATCH, otherwise an empty string." },
    confidence: { type: "number", description: ResultSchema.shape.confidence.description },
    alternatives: {
      type: "array",
      maxItems: 2,
      description: ResultSchema.shape.alternatives.description,
      items: {
        type: "object",
        properties: { diseaseId: { type: "string" }, confidence: { type: "number" } },
        required: ["diseaseId", "confidence"],
      },
    },
    observation: { type: "string", description: ResultSchema.shape.observation.description },
    observationHindi: { type: "string", description: ResultSchema.shape.observationHindi.description },
  },
  required: ["outcome", "diseaseId", "confidence", "alternatives", "observation", "observationHindi"],
};

let client: GoogleGenAI | null = null;
function getClient() {
  // Keep the key server-side only; it is never sent to the browser.
  client ??= new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY?.trim(),
    httpOptions: {
      // Two 25s attempts stay inside the 60s function limit set on /api/diagnose.
      timeout: 25_000,
      // One retry at most: when the free daily quota runs out, the grower should hear so quickly.
      retryOptions: { attempts: 2 },
      ...(process.env.GEMINI_BASE_URL ? { baseUrl: process.env.GEMINI_BASE_URL } : {}),
    },
  });
  return client;
}

/** True when a Gemini API key is configured on the server. */
export function hasGeminiCredentials() {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

export const geminiProvider: DiagnosisProvider = {
  id: `gemini:${MODEL}`,
  isDemo: false,

  async analyze({ image, crop, affectedPart, candidates }: DiagnosisInput): Promise<DiagnosisOutput> {
    if (candidates.length === 0) {
      return { outcome: "NO_RECORDS", primary: null, alternatives: [], observation: null };
    }

    const data = Buffer.from(image.bytes).toString("base64");
    if (data.length > MAX_BASE64_BYTES) throw new DiagnosisServiceError("Photo is too large for the vision model.");
    const mimeType = image.mimeType as "image/jpeg" | "image/png" | "image/webp";

    let interaction;
    try {
      interaction = await getClient().interactions.create({
        model: MODEL,
        system_instruction: SYSTEM_PROMPT,
        input: [
          { type: "image", data, mime_type: mimeType },
          { type: "text", text: buildPrompt({ crop, affectedPart, candidates }) },
        ],
        response_format: { type: "text", mime_type: "application/json", schema: RESPONSE_SCHEMA },
        // A quick visual classification: little thinking keeps the wait short for the grower.
        generation_config: { thinking_level: "low", max_output_tokens: 2048 },
        // Do not keep the grower's photo on Google's side after the answer.
        store: false,
      });
    } catch (error) {
      throw new DiagnosisServiceError("The image identification service could not be reached.", error);
    }

    if (interaction.status && interaction.status !== "completed") {
      throw new DiagnosisServiceError(`The vision model did not finish (status: ${interaction.status}).`, interaction.errors);
    }

    let raw: unknown;
    try {
      raw = JSON.parse(interaction.output_text ?? "");
    } catch (error) {
      throw new DiagnosisServiceError("The vision model returned an answer that is not valid JSON.", error);
    }
    if (raw && typeof raw === "object" && "diseaseId" in raw && (raw as { diseaseId: unknown }).diseaseId === "") {
      (raw as { diseaseId: unknown }).diseaseId = null;
    }
    const parsed = ResultSchema.safeParse(raw);
    if (!parsed.success) throw new DiagnosisServiceError("The vision model's answer did not match the expected format.", parsed.error);

    return toDiagnosisOutput(parsed.data, candidates);
  },
};
