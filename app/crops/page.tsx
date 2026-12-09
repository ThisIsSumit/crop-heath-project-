import type { Metadata } from "next";
import { Suspense } from "react";
import { CropLibrary } from "@/components/crops/crop-library";

export const metadata: Metadata = {
  title: "Crop library",
  description: "Fruit crops of Himachal Pradesh with the diseases documented for each.",
};

export default function CropsPage() {
  return (
    <Suspense>
      <CropLibrary />
    </Suspense>
  );
}
