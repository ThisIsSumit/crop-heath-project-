"use client";

import { DiseaseScanner } from "@/components/scanner/disease-scanner";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/lib/i18n/provider";

export function ScannerSection() {
  const { t } = useLanguage();
  return (
    <section id="scanner" className="container-page scroll-mt-20 pt-10 pb-6 sm:pt-14">
      <Reveal>
        <SectionHeading eyebrow={t.scanner.eyebrow} title={t.scanner.title} subtitle={t.scanner.subtitle} />
      </Reveal>
      <Reveal delay={0.1} className="mt-8">
        <DiseaseScanner />
      </Reveal>
    </section>
  );
}
