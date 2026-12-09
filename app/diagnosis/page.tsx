import type { Metadata } from "next";
import { DiagnosisPageView } from "@/components/diagnosis/diagnosis-page-view";

export const metadata: Metadata = {
  title: "Scan your crop",
  description: "Upload a photo of an affected leaf, fruit or branch to see a demonstration diagnosis report.",
};

export default async function DiagnosisPage({ searchParams }: { searchParams: Promise<{ crop?: string | string[] }> }) {
  const { crop } = await searchParams;
  const defaultCrop = typeof crop === "string" && /^[a-z0-9-]{1,60}$/.test(crop) ? crop : undefined;
  return <DiagnosisPageView defaultCrop={defaultCrop} />;
}
