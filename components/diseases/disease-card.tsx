"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CategoryBadge } from "@/components/shared/category-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiseaseSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

export function DiseaseCard({ disease, compact = false }: { disease: DiseaseSummary; compact?: boolean }) {
  const { t, l } = useLanguage();
  const image = disease.imageUrl ?? disease.crop.imageUrl;
  return (
    <Link
      href={`/diseases/${disease.id}`}
      className="group flex h-full flex-row overflow-hidden rounded-2xl border sm:flex-col sm:rounded-3xl border-line bg-white shadow-card transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lift focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none"
    >
      {/* Phones: a thumbnail row so a list of diseases scans quickly. From sm: the full image card. */}
      <div
        className={cn(
          "relative min-h-28 w-28 shrink-0 overflow-hidden bg-forest-soft sm:min-h-0 sm:w-auto",
          compact ? "sm:aspect-[16/9]" : "sm:aspect-[4/3]",
        )}
      >
        <Image
          src={image}
          alt={disease.imageUrl ? l(disease.name, disease.hindiName) : l(disease.crop.name, disease.crop.hindiName)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 112px"
          className={cn(
            "object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105",
            !disease.imageUrl && "opacity-80 saturate-50",
          )}
        />
        <CategoryBadge category={disease.category} className="absolute top-3 left-3 hidden shadow-sm sm:inline-flex" />
        {!disease.imageUrl && (
          <span className="absolute bottom-3 left-3 hidden rounded-full bg-ink/70 sm:inline px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            {t.common.noDiseasePhoto}
          </span>
        )}
        <span className="absolute right-3 bottom-3 hidden rounded-full bg-white/90 sm:inline px-2.5 py-1 text-xs font-semibold text-forest backdrop-blur">
          {l(disease.crop.name, disease.crop.hindiName)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">
        {/* On phones the image is too small for overlays, so crop and category sit here instead. */}
        <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 sm:hidden">
          <CategoryBadge category={disease.category} />
          <span className="text-xs font-semibold text-forest">{l(disease.crop.name, disease.crop.hindiName)}</span>
        </div>
        <h3 className="text-base leading-snug font-bold text-ink sm:text-lg">{l(disease.name, disease.hindiName)}</h3>
        <p className="mt-0.5 text-sm text-muted">{l(disease.hindiName, disease.name)}</p>
        {!compact && (
          <p className="mt-2 line-clamp-2 text-sm text-muted sm:mt-3 sm:line-clamp-3">{l(disease.description, disease.hindiDescription)}</p>
        )}
        {!disease.imageUrl && <p className="mt-1.5 text-xs text-muted sm:hidden">{t.common.noDiseasePhoto}</p>}
        <span className="mt-auto hidden items-center gap-1 pt-4 text-sm font-semibold text-forest sm:inline-flex">
          {t.common.seeDetails}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function DiseaseCardSkeleton() {
  return (
    <div className="flex overflow-hidden rounded-2xl border border-line bg-white sm:block sm:rounded-3xl">
      <Skeleton className="min-h-28 w-28 shrink-0 rounded-none sm:aspect-[4/3] sm:min-h-0 sm:w-auto" />
      <div className="flex-1 space-y-3 p-3 sm:p-5">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}
