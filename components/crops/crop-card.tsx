"use client";

import { ArrowUpRight, BookOpenCheck, Hourglass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n/provider";
import type { CropSummary } from "@/lib/types";

export function CropCard({ crop, priority = false }: { crop: CropSummary; priority?: boolean }) {
  const { t, l } = useLanguage();
  const covered = crop.diseaseCount > 0;
  return (
    <Link
      href={`/crops/${crop.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lift focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-soft">
        <Image
          src={crop.imageUrl}
          alt={l(crop.name, crop.hindiName)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
        />
        <Badge variant="outline" className="absolute top-3 left-3 border-0 bg-white/90 backdrop-blur">
          {t.cropCategory[crop.category]}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-bold text-ink">{l(crop.name, crop.hindiName)}</h3>
          <span className="text-sm font-medium text-muted">{l(crop.hindiName, crop.name)}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{l(crop.description, crop.hindiDescription)}</p>
        <div className="mt-4 flex items-center justify-between gap-2 pt-1">
          {covered ? (
            <Badge variant="leaf">
              <BookOpenCheck aria-hidden /> {t.cropsPage.diseasesCount(crop.diseaseCount)}
            </Badge>
          ) : (
            <Badge variant="outline">
              <Hourglass aria-hidden /> {t.cropsPage.noCoverage}
            </Badge>
          )}
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest">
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
    <div className="overflow-hidden rounded-3xl border border-line bg-white">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-6 w-1/2 rounded-full" />
      </div>
    </div>
  );
}
