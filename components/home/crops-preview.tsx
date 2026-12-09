"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CropCard, CropCardSkeleton } from "@/components/crops/crop-card";
import { ErrorState } from "@/components/shared/error-state";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { useApi } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { CropSummary } from "@/lib/types";

/** A cross section of the state's fruit belt; all data still comes from the API. */
const FEATURED = ["apple", "peach", "cherry", "walnut", "mango", "citrus", "pomegranate", "grapes"];

export function CropsPreview() {
  const { t } = useLanguage();
  const { data, status, error, reload } = useApi<{ crops: CropSummary[] }>("/api/crops");
  const all = data?.crops;
  const featured = all
    ? FEATURED.map((slug) => all.find((c) => c.slug === slug)).filter((c): c is CropSummary => Boolean(c))
    : undefined;

  const viewAll = (
    <Button asChild variant="outline">
      <Link href="/crops">
        {all ? t.home.cropsAll(all.length) : t.common.viewAll} <ArrowRight />
      </Link>
    </Button>
  );

  return (
    <section className="container-page py-12 sm:py-20 lg:py-24" aria-labelledby="crops-preview">
      <Reveal>
        <SectionHeading eyebrow={t.home.cropsEyebrow} title={t.home.cropsTitle} subtitle={t.home.cropsSubtitle} action={<div className="hidden sm:block">{viewAll}</div>} />
      </Reveal>
      <div className="mt-10">
        {status === "error" && !all ? (
          <ErrorState error={error} onRetry={reload} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featured
              ? featured.map((crop, i) => (
                  <Reveal key={crop.slug} delay={(i % 4) * 0.06} className="h-full">
                    <CropCard crop={crop} />
                  </Reveal>
                ))
              : Array.from({ length: 8 }, (_, i) => <CropCardSkeleton key={i} />)}
          </div>
        )}
      </div>
      <div className="mt-8 sm:hidden">{viewAll}</div>
    </section>
  );
}
