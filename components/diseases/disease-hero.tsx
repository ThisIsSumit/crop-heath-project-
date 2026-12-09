"use client";

import Image from "next/image";
import Link from "next/link";
import { CategoryBadge } from "@/components/shared/category-badge";
import { PhotoCredit } from "@/components/shared/photo-credit";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiseaseSummary } from "@/lib/types";

/** Image and naming block for a disease (library page and diagnosis report). */
export function DiseaseIdentity({ disease, headingLevel = "h1" }: { disease: DiseaseSummary; headingLevel?: "h1" | "h2" }) {
  const { t, l } = useLanguage();
  const Heading = headingLevel;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <CategoryBadge category={disease.category} />
        <Link
          href={`/crops/${disease.crop.slug}`}
          className="inline-flex min-h-9 items-center rounded-full bg-forest-soft px-3 text-xs font-semibold text-forest transition-colors hover:bg-leaf-soft focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none lg:min-h-7"
        >
          {t.diseaseDetail.crop}: {l(disease.crop.name, disease.crop.hindiName)}
        </Link>
      </div>
      <Heading className="mt-4 text-heading font-bold text-ink">{l(disease.name, disease.hindiName)}</Heading>
      <p className="mt-2 text-xl font-semibold text-forest/80">{l(disease.hindiName, disease.name)}</p>
      <p className="mt-2 text-base text-muted">
        <span className="font-mono text-sm">{disease.scientificName}</span>
      </p>
    </div>
  );
}

export function DiseaseImage({ disease, priority = false }: { disease: DiseaseSummary; priority?: boolean }) {
  const { t, l } = useLanguage();
  const hasOwn = Boolean(disease.imageUrl);
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-forest-soft shadow-card">
        <Image
          src={disease.imageUrl ?? disease.crop.imageUrl}
          alt={hasOwn ? l(disease.name, disease.hindiName) : l(disease.crop.name, disease.crop.hindiName)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className={hasOwn ? "object-cover" : "object-cover opacity-80 saturate-50"}
        />
      </div>
      <figcaption className="mt-2 space-y-1">
        {!hasOwn && <p className="text-xs font-medium text-muted">{t.diseaseDetail.imageFallback}</p>}
        <PhotoCredit credit={disease.imageCredit} sourceUrl={disease.imageSourceUrl} />
      </figcaption>
    </figure>
  );
}
