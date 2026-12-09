import type { Metadata } from "next";
import { AboutView } from "@/components/about/about-view";

export const metadata: Metadata = {
  title: "About",
  description: "Purpose, sources and prototype status of Phal Swasthya Saathi.",
};

export default function AboutPage() {
  return <AboutView />;
}
