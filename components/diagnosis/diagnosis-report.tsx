"use client";

import { motion } from "framer-motion";
import { BookOpen, Camera, Eye, FileQuestion, FlaskConical, Leaf, ScanLine, SearchX, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DiseaseCard } from "@/components/diseases/disease-card";
import { DiseaseGuide } from "@/components/diseases/disease-guide";
import { DiseaseIdentity } from "@/components/diseases/disease-hero";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { CategoryBadge } from "@/components/shared/category-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiagnosisOutcome, DiagnosisReport as Report } from "@/lib/types";
import { formatPercent } from "@/lib/utils";
import { ConfidenceMeter } from "./confidence-meter";
import { DeleteDiagnosisButton } from "./delete-diagnosis-button";

export function DiagnosisReport({ id }: { id: string }) {
  const { t, l, lang } = useLanguage();
  const router = useRouter();
  const { status, data, error, reload } = useApi<{ diagnosis: Report }>(`/api/diagnoses/${encodeURIComponent(id)}`);

  if (status === "error" && (error.code === "NOT_FOUND" || error.code === "VALIDATION_ERROR")) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={FileQuestion}
          title={t.diagnosis.notFoundTitle}
          body={t.diagnosis.notFoundBody}
          action={
            <Button asChild>
              <Link href="/diagnosis">{t.diagnosis.scanAnother}</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (status === "error") return <div className="container-page py-16"><ErrorState error={error} onRetry={reload} /></div>;

  const report = data?.diagnosis;
  if (!report) return <ReportSkeleton />;

  const disease = report.diseaseDetail;
  const labels = report.isDemo ? t.diagnosis : t.diagnosis.model;
  const outcome: DiagnosisOutcome = report.outcome ?? (disease ? "MATCH" : "NO_RECORDS");
  const cropName = l(report.crop.name, report.crop.hindiName);
  const scannedAt = new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "long", timeStyle: "short" }).format(
    new Date(report.createdAt),
  );

  return (
    <article className="container-page py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {report.isDemo ? (
          <Badge variant="sun" className="px-3 py-1 text-sm">
            <FlaskConical aria-hidden /> {t.diagnosis.demoBadge}
          </Badge>
        ) : (
          <span />
        )}
        <LanguageToggle layoutId="lang-pill-report" />
      </div>

      {report.isDemo && (
        <motion.aside
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="mt-5 flex gap-4 rounded-3xl border border-sun bg-sun-soft p-5 sm:p-6"
          aria-label={t.diagnosis.demoTitle}
        >
          <FlaskConical className="mt-0.5 size-6 shrink-0 text-[#8a6508]" aria-hidden />
          <div>
            <h2 className="text-lg font-bold text-ink">{t.diagnosis.demoTitle}</h2>
            <p className="mt-1 text-[#5d4a12]">{t.diagnosis.demoBody}</p>
          </div>
        </motion.aside>
      )}

      <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,26rem)_1fr]">
        {/* Uploaded photo and scan details */}
        <div className="rounded-3xl border border-line bg-white p-3 shadow-card">
          {/* eslint-disable-next-line @next/next/no-img-element -- dynamic API image */}
          <img
            src={report.imageUrl}
            alt={t.diagnosis.uploadedPhoto}
            className="aspect-[4/3] w-full rounded-2xl bg-cream object-cover"
          />
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 p-3 pt-4 text-sm">
            <div>
              <dt className="text-muted">{t.diagnosis.crop}</dt>
              <dd className="font-semibold text-ink">{l(report.crop.name, report.crop.hindiName)}</dd>
            </div>
            <div>
              <dt className="text-muted">{t.diagnosis.part}</dt>
              <dd className="font-semibold text-ink">{t.plantPart[report.affectedPart]}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted">{t.diagnosis.scannedOn}</dt>
              <dd className="font-semibold text-ink">{scannedAt}</dd>
            </div>
          </dl>
        </div>

        {/* Result */}
        <div className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
          {disease ? (
            <>
              <p className="text-sm font-semibold tracking-wide text-leaf uppercase">{labels.possible}</p>
              <div className="mt-3">
                <DiseaseIdentity disease={disease} headingLevel="h1" />
              </div>
              <div className="mt-6">
                <ConfidenceMeter value={report.confidence} isDemo={report.isDemo} />
              </div>
              {report.alternatives.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-sm font-semibold text-muted">{labels.alternatives}</h2>
                  <ul className="mt-2 space-y-2">
                    {report.alternatives.map((alt) => (
                      <li key={alt.disease.id}>
                        <Link
                          href={`/diseases/${alt.disease.id}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-leaf hover:bg-leaf-soft/50"
                        >
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate font-semibold text-ink">{l(alt.disease.name, alt.disease.hindiName)}</span>
                            <span className="mt-1"><CategoryBadge category={alt.disease.category} /></span>
                          </span>
                          <span className="shrink-0 text-sm font-semibold text-muted tabular-nums">{formatPercent(alt.confidence)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : outcome === "NO_RECORDS" || outcome === "MATCH" ? (
            <EmptyState
              icon={SearchX}
              title={t.diagnosis.noMatchTitle}
              body={t.diagnosis.noMatchBody(cropName)}
              className="border-0 bg-transparent py-6"
            />
          ) : (
            <OutcomeNotice outcome={outcome} cropName={cropName} />
          )}
          <Observation report={report} />
          {!disease && outcome === "NO_MATCH" && report.alternatives.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-muted">{t.diagnosis.compare}</h2>
              <ul className="mt-2 space-y-2">
                {report.alternatives.map((alt) => (
                  <li key={alt.disease.id}>
                    <Link
                      href={`/diseases/${alt.disease.id}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-leaf hover:bg-leaf-soft/50"
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-semibold text-ink">{l(alt.disease.name, alt.disease.hindiName)}</span>
                        <span className="mt-1"><CategoryBadge category={alt.disease.category} /></span>
                      </span>
                      <BookOpen className="size-4 shrink-0 text-muted" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <Button asChild>
              <Link href={`/diagnosis?crop=${report.crop.slug}`}>
                <ScanLine /> {t.diagnosis.scanAnother}
              </Link>
            </Button>
            {disease && (
              <Button asChild variant="outline">
                <Link href={`/diseases/${disease.id}`}>
                  <BookOpen /> {t.diagnosis.openLibrary}
                </Link>
              </Button>
            )}
            {report.isOwner && <DeleteDiagnosisButton id={report.id} onDeleted={() => router.push("/diagnosis")} />}
          </div>
        </div>
      </section>

      {disease && (
        <>
          <div className="mt-10 max-w-4xl">
            <DiseaseGuide disease={disease} />
          </div>
          {disease.related.length > 0 && (
            <section className="mt-14" aria-labelledby="related-title">
              <h2 id="related-title" className="text-2xl font-bold text-ink">{t.diseaseDetail.related}</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {disease.related.map((d) => (
                  <DiseaseCard key={d.id} disease={d} compact />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </article>
  );
}

const OUTCOME_ICONS: Record<"NO_MATCH" | "HEALTHY" | "UNCLEAR_PHOTO", LucideIcon> = {
  NO_MATCH: SearchX,
  HEALTHY: Leaf,
  UNCLEAR_PHOTO: Camera,
};

function OutcomeNotice({ outcome, cropName }: { outcome: "NO_MATCH" | "HEALTHY" | "UNCLEAR_PHOTO"; cropName: string }) {
  const { t } = useLanguage();
  const copy = t.diagnosis.outcome[outcome];
  const Icon = OUTCOME_ICONS[outcome];
  return (
    <div>
      <span
        className={`inline-flex size-12 items-center justify-center rounded-2xl ${outcome === "HEALTHY" ? "bg-leaf-soft text-forest" : "bg-sun-soft text-[#8a6508]"}`}
      >
        <Icon className="size-6" aria-hidden />
      </span>
      <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">{copy.title}</h1>
      <p className="mt-2 max-w-prose text-muted">{copy.body(cropName)}</p>
    </div>
  );
}

/** The model's own description of the photo, shown in both languages (current language first). */
function Observation({ report }: { report: Report }) {
  const { t, lang } = useLanguage();
  if (!report.observation || !report.observationHi) return null;
  const lines =
    lang === "hi"
      ? [{ lang: "hi", text: report.observationHi }, { lang: "en", text: report.observation }]
      : [{ lang: "en", text: report.observation }, { lang: "hi", text: report.observationHi }];
  return (
    <div className="mt-6 rounded-2xl border border-line bg-cream/60 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-forest">
        <Eye className="size-4" aria-hidden /> {t.diagnosis.observed}
      </p>
      {lines.map((line, i) => (
        <p key={line.lang} lang={line.lang} className={i === 0 ? "mt-2 text-ink" : "mt-1.5 text-sm text-muted"}>
          {line.text}
        </p>
      ))}
    </div>
  );
}

function ReportSkeleton() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Skeleton className="h-7 w-32 rounded-full" />
      <Skeleton className="mt-5 h-24 rounded-3xl" />
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <Skeleton className="aspect-[4/3] rounded-3xl" />
        <div className="space-y-4 rounded-3xl border border-line bg-white p-8">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-3 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
