import type { Metadata } from "next";
import { Suspense } from "react";
import { DiseaseLibrary } from "@/components/diseases/disease-library";

export const metadata: Metadata = {
  title: "Disease library",
  description: "Search fruit diseases and pests by crop and type, in Hindi and English.",
};

export default function DiseasesPage() {
  return (
    <Suspense>
      <DiseaseLibrary />
    </Suspense>
  );
}
