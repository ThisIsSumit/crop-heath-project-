import { createHash } from "node:crypto";
import type { DiagnosisInput, DiagnosisOutput, DiagnosisProvider } from "./types";

/**
 * MOCK provider — it does NOT look at the image content.
 *
 * It picks one of the diseases seeded for the selected crop, preferring diseases
 * known to affect the selected plant part, and derives a simulated confidence.
 * The choice is deterministic: the same photo, crop and part always give the
 * same demo result, which keeps demonstrations repeatable.
 */
const SIMULATED_LATENCY_MS = 900; // lets the UI show its analysing state; no real work happens

function score(seed: string, id: string) {
  return createHash("sha256").update(`${seed}:${id}`).digest().readUInt32BE(0);
}

export const mockProvider: DiagnosisProvider = {
  id: "mock-v1",
  isDemo: true,

  async analyze({ image, affectedPart, candidates }: DiagnosisInput): Promise<DiagnosisOutput> {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));

    if (candidates.length === 0) return { outcome: "NO_RECORDS", primary: null, alternatives: [], observation: null };

    const matchingPart = candidates.filter((c) => c.affectedParts.includes(affectedPart));
    const pool = matchingPart.length > 0 ? matchingPart : candidates;
    const seed = `${image.sha256}:${affectedPart}`;
    const ranked = [...pool].sort((a, b) => score(seed, a.id) - score(seed, b.id));

    const seedByte = parseInt(image.sha256.slice(0, 2), 16); // 0–255
    const top = 0.62 + (seedByte % 30) / 100; // 0.62 – 0.91
    const round = (n: number) => Math.round(n * 100) / 100;

    return {
      outcome: "MATCH",
      observation: null,
      primary: { diseaseId: ranked[0].id, confidence: round(top) },
      alternatives: ranked.slice(1, 3).map((c, i) => ({
        diseaseId: c.id,
        confidence: round(Math.max(0.05, (1 - top) * (i === 0 ? 0.6 : 0.3))),
      })),
    };
  },
};
