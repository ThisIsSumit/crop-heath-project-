/**
 * Seeds the database with the crop catalogue and bilingual disease records.
 * Safe to re-run: crops are upserted and each disease's child rows are rebuilt.
 *
 *   npm run db:seed
 */
import { PrismaClient } from "@prisma/client";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { crops } from "./data/crops";
import type { DiseaseSeed } from "./data/disease-types";
import { moreFruitDiseases } from "./data/diseases-more";
import { subtropicalAndNutDiseases } from "./data/diseases-subtropical";
import { temperateDiseases } from "./data/diseases-temperate";

const prisma = new PrismaClient();

type Credit = { file: string; credit: string; sourceUrl: string };
const creditsPath = path.join(__dirname, "data", "image-credits.json");
const credits: Record<string, Credit> = existsSync(creditsPath)
  ? JSON.parse(readFileSync(creditsPath, "utf8"))
  : {};

const MANAGEMENT_ORDER = ["CULTURAL", "BIOLOGICAL", "CHEMICAL", "PREVENTION", "EXPERT"] as const;

async function seedCrops() {
  const ids = new Map<string, string>();
  for (const [index, crop] of crops.entries()) {
    const credit = credits[`crop:${crop.slug}`];
    const data = {
      ...crop,
      imageUrl: credit ? `/images/crops/${credit.file}` : "/images/site/hero-orchard.jpg",
      imageCredit: credit?.credit ?? null,
      imageSourceUrl: credit?.sourceUrl ?? null,
      sortOrder: index,
    };
    const row = await prisma.crop.upsert({ where: { slug: crop.slug }, create: data, update: data });
    ids.set(crop.slug, row.id);
  }
  return ids;
}

async function seedDisease(d: DiseaseSeed, cropId: string) {
  const credit = credits[`disease:${d.id}`];
  const base = {
    cropId,
    name: d.name,
    hindiName: d.hindiName,
    scientificName: d.scientificName,
    category: d.category,
    description: d.description[0],
    hindiDescription: d.description[1],
    causes: d.causes[0],
    hindiCauses: d.causes[1],
    affectedParts: d.parts,
    imageUrl: credit ? `/images/diseases/${credit.file}` : null,
    imageCredit: credit?.credit ?? null,
    imageSourceUrl: credit?.sourceUrl ?? null,
  };

  const managements = MANAGEMENT_ORDER.flatMap((type) =>
    (d.manage[type] ?? []).map(([description, hindiDescription], i) => ({ type, description, hindiDescription, sortOrder: i })),
  );

  await prisma.$transaction([
    prisma.disease.upsert({ where: { id: d.id }, create: { id: d.id, ...base }, update: base }),
    prisma.symptom.deleteMany({ where: { diseaseId: d.id } }),
    prisma.management.deleteMany({ where: { diseaseId: d.id } }),
    prisma.source.deleteMany({ where: { diseaseId: d.id } }),
    prisma.symptom.createMany({
      data: d.symptoms.map(([description, hindiDescription], i) => ({ diseaseId: d.id, description, hindiDescription, sortOrder: i })),
    }),
    prisma.management.createMany({ data: managements.map((m) => ({ ...m, diseaseId: d.id })) }),
    prisma.source.createMany({ data: d.sources.map((s) => ({ ...s, diseaseId: d.id })) }),
  ]);
}

async function main() {
  const cropIds = await seedCrops();
  const diseases = [...temperateDiseases, ...subtropicalAndNutDiseases, ...moreFruitDiseases];

  const seen = new Set<string>();
  for (const d of diseases) {
    if (seen.has(d.id)) throw new Error(`Duplicate disease id: ${d.id}`);
    seen.add(d.id);
    const cropId = cropIds.get(d.crop);
    if (!cropId) throw new Error(`Disease ${d.id} references unknown crop "${d.crop}"`);
    await seedDisease(d, cropId);
  }

  // Remove diseases that were dropped from the dataset (their diagnoses keep a null diseaseId).
  const removed = await prisma.disease.deleteMany({ where: { id: { notIn: [...seen] } } });

  console.log(`Seeded ${cropIds.size} crops and ${diseases.length} diseases (removed ${removed.count} stale).`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
