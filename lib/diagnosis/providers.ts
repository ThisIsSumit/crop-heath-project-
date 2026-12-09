import "server-only";
import { claudeProvider, hasClaudeCredentials } from "./claude-provider";
import { geminiProvider, hasGeminiCredentials } from "./gemini-provider";
import { mockProvider } from "./mock-provider";
import type { DiagnosisProvider } from "./types";

const providers: Record<string, DiagnosisProvider> = {
  gemini: geminiProvider,
  claude: claudeProvider,
  mock: mockProvider,
};

/**
 * DIAGNOSIS_PROVIDER picks the engine:
 * - "gemini": real identification with Google Gemini (free tier; needs GEMINI_API_KEY)
 * - "claude": real identification with Claude (paid; needs ANTHROPIC_API_KEY)
 * - "mock":   clearly labelled demo results, no image analysis
 * - unset or "auto": gemini if its key is set, else claude if its key is set, else mock
 */
export function getDiagnosisProvider(): DiagnosisProvider {
  const key = process.env.DIAGNOSIS_PROVIDER?.trim().toLowerCase() || "auto";
  if (key === "auto") {
    if (hasGeminiCredentials()) return geminiProvider;
    if (hasClaudeCredentials()) return claudeProvider;
    return mockProvider;
  }
  const provider = providers[key];
  if (!provider) throw new Error(`Unknown DIAGNOSIS_PROVIDER "${key}". Use auto, ${Object.keys(providers).join(", ")}.`);
  return provider;
}
