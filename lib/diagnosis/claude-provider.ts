import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { DiagnosisInput, DiagnosisOutput, DiagnosisProvider } from "./types";
import { buildPrompt, DiagnosisServiceError, MAX_BASE64_BYTES, ResultSchema, SYSTEM_PROMPT, toDiagnosisOutput } from "./vision-common";

/**
 * Real image identification with Claude's vision model (paid API key required).
 * Prompt, schema and result checks are shared with the other vision providers.
 */

const MODEL = process.env.CLAUDE_MODEL?.trim() || "claude-opus-5-5";

let client: Anthropic | null = null;
function getClient() {
  // Reads ANTHROPIC_API_KEY from the environment. Keep the key server-side only.
  client ??= new Anthropic({ timeout: 25_000, maxRetries: 1 }) // two attempts fit the 60s route limit;
  return client;
}

/** True when credentials for the real provider are configured on the server. */
export function hasClaudeCredentials() {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim() || process.env.ANTHROPIC_AUTH_TOKEN?.trim());
}

export { DiagnosisServiceError };

export const claudeProvider: DiagnosisProvider = {
  id: `claude:${MODEL}`,
  isDemo: false,

  async analyze({ image, crop, affectedPart, candidates }: DiagnosisInput): Promise<DiagnosisOutput> {
    if (candidates.length === 0) {
      return { outcome: "NO_RECORDS", primary: null, alternatives: [], observation: null };
    }

    const data = Buffer.from(image.bytes).toString("base64");
    if (data.length > MAX_BASE64_BYTES) throw new DiagnosisServiceError("Photo is too large for the vision model.");
    const mediaType = image.mimeType as "image/jpeg" | "image/png" | "image/webp";

    let response;
    try {
      response = await getClient().beta.messages.parse({
        model: MODEL,
        max_tokens: 4096,
        // Simple visual classification: low effort keeps the wait short for the grower.
        output_config: { effort: "low", format: betaZodOutputFormat(ResultSchema) },
        // If a safety classifier declines, retry server-side on Anthropic's recommended fallback model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: mediaType, data } },
              {
                type: "text",
                text: buildPrompt({ crop, affectedPart, candidates }),
              },
            ],
          },
        ],
      });
    } catch (error) {
      throw new DiagnosisServiceError("The image identification service could not be reached.", error);
    }

    if (response.stop_reason === "refusal") throw new DiagnosisServiceError("The vision model declined to analyse this photo.");
    const parsed = response.parsed_output;
    if (!parsed) throw new DiagnosisServiceError(`Unexpected response from the vision model (stop reason: ${response.stop_reason}).`);

    return toDiagnosisOutput(parsed, candidates);
  },
};
