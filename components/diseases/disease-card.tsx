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
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lift focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none"
    >
      <div className={cn("relative overflow-hidden bg-forest-soft", compact ? "aspect-[16/9]" : "aspect-[4/3]")}>
        <Image
          src={image}
          alt={disease.imageUrl ? l(disease.name, disease.hindiName) : l(disease.crop.name, disease.crop.hindiName)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105",
            !disease.imageUrl && "opacity-80 saturate-50",
          )}
        />
        <CategoryBadge category={disease.category} className="absolute top-3 left-3 shadow-sm" />
        {!disease.imageUrl && (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            {t.common.noDiseasePhoto}
          </span>
        )}
        <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-forest backdrop-blur">
          {l(disease.crop.name, disease.crop.hindiName)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{l(disease.name, disease.hindiName)}</h3>
        <p className="mt-0.5 text-sm text-muted">{l(disease.hindiName, disease.name)}</p>
        {!compact && <p className="mt-3 line-clamp-3 text-sm text-muted">{l(disease.description, disease.hindiDescription)}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-forest">
          {t.common.seeDetails}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function DiseaseCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}
