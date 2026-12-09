"use client";

import { ArrowLeft, FileQuestion, Leaf, ScanLine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DiseaseCard, DiseaseCardSkeleton } from "@/components/diseases/disease-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PhotoCredit } from "@/components/shared/photo-credit";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { CropDetail } from "@/lib/types";

export function CropDetailView({ slug }: { slug: string }) {
  const { t, l } = useLanguage();
  const { status, data, error, reload } = useApi<{ crop: CropDetail }>(`/api/crops/${encodeURIComponent(slug)}`);

  if (status === "error" && error.code === "NOT_FOUND") {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={FileQuestion}
          title={t.cropDetail.notFoundTitle}
          body={t.cropDetail.notFoundBody}
          action={
            <Button asChild>
              <Link href="/crops">{t.cropDetail.back}</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (status === "error") return <div className="container-page py-16"><ErrorState error={error} onRetry={reload} /></div>;

  const crop = data?.crop;
  return (
    <div className="container-page py-8 sm:py-12">
      <Button asChild variant="ghost" size="sm" className="-ml-3 h-11 lg:h-9">
        <Link href="/crops">
          <ArrowLeft /> {t.cropDetail.back}
        </Link>
      </Button>

      {!crop ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] rounded-3xl" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
          </div>
        </div>
      ) : (
        <header className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-forest-soft shadow-card">
              <Image src={crop.imageUrl} alt={l(crop.name, crop.hindiName)} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2">
              <PhotoCredit credit={crop.imageCredit} sourceUrl={crop.imageSourceUrl} />
            </figcaption>
          </figure>
          <div>
            <Badge>{t.cropCategory[crop.category]}</Badge>
            <h1 className="mt-4 text-title font-bold text-ink">{l(crop.name, crop.hindiName)}</h1>
            <p className="mt-2 text-2xl font-semibold text-forest/80">{l(crop.hindiName, crop.name)}</p>
            <p className="mt-5 text-lg text-muted">{l(crop.description, crop.hindiDescription)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={`/diagnosis?crop=${crop.slug}`}>
                  <ScanLine /> {t.cropDetail.scanThis}
                </Link>
              </Button>
              {crop.diseaseCount > 0 && (
                <Button asChild size="lg" variant="outline">
                  <Link href={`/diseases?crop=${crop.slug}`}>{t.diseasesPage.title}</Link>
                </Button>
              )}
            </div>
          </div>
        </header>
      )}

      <section className="mt-14" aria-labelledby="crop-diseases">
        <h2 id="crop-diseases" className="text-subheading font-bold text-ink">
          {t.cropDetail.diseasesTitle}
          {crop && <span className="ml-2 text-lg font-semibold text-muted">({crop.diseaseCount})</span>}
        </h2>
        <div className="mt-6">
          {!crop ? (
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, i) => (
                <DiseaseCardSkeleton key={i} />
              ))}
            </div>
          ) : crop.diseaseList.length === 0 ? (
            <EmptyState
              icon={Leaf}
              title={t.cropDetail.noDiseasesTitle}
              body={t.cropDetail.noDiseasesBody(l(crop.name, crop.hindiName))}
              action={
                <Button asChild variant="outline">
                  <Link href="/diseases">{t.diseasesPage.title}</Link>
                </Button>
              }
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {crop.diseaseList.map((d) => (
                <DiseaseCard key={d.id} disease={d} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
