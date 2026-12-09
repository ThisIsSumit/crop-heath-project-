"use client";

import { ArrowUpRight, BookOpenCheck, Hourglass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n/provider";
import type { CropSummary } from "@/lib/types";

/** Lets a coverage badge wrap inside a narrow two-column phone card. */
const MOBILE_WRAP = "max-w-full rounded-lg py-1 leading-tight whitespace-normal sm:rounded-full sm:py-0.5 sm:whitespace-nowrap";

export function CropCard({ crop, priority = false }: { crop: CropSummary; priority?: boolean }) {
  const { t, l } = useLanguage();
  const covered = crop.diseaseCount > 0;
  return (
    <Link
      href={`/crops/${crop.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border sm:rounded-3xl border-line bg-white shadow-card transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lift focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-soft">
        <Image
          src={crop.imageUrl}
          alt={l(crop.name, crop.hindiName)}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
        />
        <Badge variant="outline" className="absolute top-3 left-3 hidden border-0 bg-white/90 backdrop-blur sm:inline-flex">
          {t.cropCategory[crop.category]}
        </Badge>
      </div>
      {/* Phones show two cards per row, so the body keeps only name, Hindi name and coverage. */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
          <h3 className="text-base leading-snug font-bold text-ink sm:text-xl">{l(crop.name, crop.hindiName)}</h3>
          <span className="text-xs font-medium text-muted sm:shrink-0 sm:text-sm">{l(crop.hindiName, crop.name)}</span>
        </div>
        <p className="mt-2 hidden text-sm text-muted sm:line-clamp-2">{l(crop.description, crop.hindiDescription)}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3 sm:pt-5">
          {covered ? (
            <Badge variant="leaf" className={MOBILE_WRAP}>
              <BookOpenCheck aria-hidden /> {t.cropsPage.diseasesCount(crop.diseaseCount)}
            </Badge>
          ) : (
            <Badge variant="outline" className={MOBILE_WRAP}>
              <Hourglass aria-hidden /> {t.cropsPage.noCoverage}
            </Badge>
          )}
          <span className="hidden items-center gap-1 text-sm font-semibold text-forest sm:inline-flex">
            {t.common.explore}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function CropCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white sm:rounded-3xl">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-3 sm:p-5">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="hidden h-4 w-full sm:block" />
        <Skeleton className="hidden h-4 w-4/5 sm:block" />
        <Skeleton className="h-6 w-1/2 rounded-full" />
      </div>
    </div>
  );
}
