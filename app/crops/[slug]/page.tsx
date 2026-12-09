import type { Metadata } from "next";
import { CropDetailView } from "@/components/crops/crop-detail-view";

export const metadata: Metadata = { title: "Crop" };

export default async function CropPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CropDetailView slug={slug} />;
}
