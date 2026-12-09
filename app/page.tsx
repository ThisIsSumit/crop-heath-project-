import { BilingualSection } from "@/components/home/bilingual-section";
import { CropsPreview } from "@/components/home/crops-preview";
import { DiseasesPreview } from "@/components/home/diseases-preview";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ScannerSection } from "@/components/home/scanner-section";
import { TaglineReveal } from "@/components/home/tagline-reveal";
import { WhySection } from "@/components/home/why-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScannerSection />
      <CropsPreview />
      <DiseasesPreview />
      <HowItWorks />
      <TaglineReveal />
      <WhySection />
      <BilingualSection />
    </>
  );
}
