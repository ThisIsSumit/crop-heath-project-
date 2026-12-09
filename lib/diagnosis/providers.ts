import "server-only";
import { claudeProvider, hasClaudeCredentials } from "./claude-provider";
import { mockProvider } from "./mock-provider";
import type { DiagnosisProvider } from "./types";

const providers: Record<string, DiagnosisProvider> = {
  claude: claudeProvider,
  mock: mockProvider,
};

/**
 * DIAGNOSIS_PROVIDER picks the engine:
 * - "claude": real identification with Claude's vision model (needs ANTHROPIC_API_KEY)
 * - "mock":   clearly labelled demo results, no image analysis
 * - unset or "auto": "claude" when a key is configured, otherwise "mock"
 */
export function getDiagnosisProvider(): DiagnosisProvider {
  const key = process.env.DIAGNOSIS_PROVIDER?.trim().toLowerCase() || "auto";
  if (key === "auto") return hasClaudeCredentials() ? claudeProvider : mockProvider;
  const provider = providers[key];
  if (!provider) throw new Error(`Unknown DIAGNOSIS_PROVIDER "${key}". Use auto, ${Object.keys(providers).join(" or ")}.`);
  return provider;
}
