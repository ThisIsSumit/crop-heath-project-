"use client";

import { DiseaseScanner } from "@/components/scanner/disease-scanner";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/lib/i18n/provider";
import { DiagnosisHistory } from "./diagnosis-history";

export function DiagnosisPageView({ defaultCrop }: { defaultCrop?: string }) {
  const { t } = useLanguage();
  return (
    <div className="container-page py-10 sm:py-14">
      <SectionHeading as="h1" eyebrow={t.scanner.eyebrow} title={t.diagnosis.pageTitle} subtitle={t.diagnosis.pageSubtitle} />
      <div className="mt-8">
        <DiseaseScanner defaultCrop={defaultCrop} />
      </div>
      <div className="mt-16 max-w-3xl">
        <DiagnosisHistory />
      </div>
    </div>
  );
}
