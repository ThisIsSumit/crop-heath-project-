"use client";

import { ArrowLeft, FileQuestion, ScanLine } from "lucide-react";
import Link from "next/link";
import { DiseaseCard } from "@/components/diseases/disease-card";
import { DiseaseGuide } from "@/components/diseases/disease-guide";
import { DiseaseIdentity, DiseaseImage } from "@/components/diseases/disease-hero";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiseaseDetail } from "@/lib/types";

export function DiseaseDetailView({ id }: { id: string }) {
  const { t, l } = useLanguage();
  const { status, data, error, reload } = useApi<{ disease: DiseaseDetail }>(`/api/diseases/${encodeURIComponent(id)}`);

  if (status === "error" && error.code === "NOT_FOUND") {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={FileQuestion}
          title={t.diseaseDetail.notFoundTitle}
          body={t.diseaseDetail.notFoundBody}
          action={
            <Button asChild>
              <Link href="/diseases">{t.diseaseDetail.back}</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (status === "error") return <div className="container-page py-16"><ErrorState error={error} onRetry={reload} /></div>;

  const disease = data?.disease;
  return (
    <article className="container-page py-8 sm:py-12">
      <div className="flex items-center justify-between gap-4">
        <Button asChild variant="ghost" size="sm" className="-ml-3 h-11 lg:h-9">
          <Link href="/diseases">
            <ArrowLeft /> {t.diseaseDetail.back}
          </Link>
        </Button>
        <LanguageToggle layoutId="lang-pill-disease" className="hidden md:inline-flex" />
      </div>

      {!disease ? (
        <DetailSkeleton />
      ) : (
        <>
          <header className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <DiseaseIdentity disease={disease} />
              <Button asChild className="mt-6">
                <Link href={`/diagnosis?crop=${disease.crop.slug}`}>
                  <ScanLine /> {t.diseaseDetail.scanCrop}
                </Link>
              </Button>
            </div>
            <DiseaseImage disease={disease} priority />
          </header>

          <div className="mt-10 max-w-4xl">
            <DiseaseGuide disease={disease} />
          </div>

          {disease.related.length > 0 && (
            <section className="mt-14" aria-labelledby="related-title">
              <h2 id="related-title" className="text-2xl font-bold text-ink">
                {t.diseaseDetail.related} · {l(disease.crop.name, disease.crop.hindiName)}
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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

function DetailSkeleton() {
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-4">
        <Skeleton className="h-6 w-40 rounded-full" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="mt-6 h-11 w-44 rounded-full" />
      </div>
      <Skeleton className="aspect-[4/3] rounded-3xl" />
      <div className="space-y-4 lg:col-span-2">
        <Skeleton className="h-40 rounded-3xl" />
        <Skeleton className="h-16 rounded-2xl" />
        <Skeleton className="h-16 rounded-2xl" />
      </div>
    </div>
  );
}
