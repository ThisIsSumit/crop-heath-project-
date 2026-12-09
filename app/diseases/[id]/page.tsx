import type { Metadata } from "next";
import { DiseaseDetailView } from "@/components/diseases/disease-detail-view";

export const metadata: Metadata = { title: "Disease guide" };

export default async function DiseasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DiseaseDetailView id={id} />;
}
