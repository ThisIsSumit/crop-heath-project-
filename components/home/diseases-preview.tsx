"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DiseaseCard, DiseaseCardSkeleton } from "@/components/diseases/disease-card";
import { ErrorState } from "@/components/shared/error-state";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { useApi, withQuery } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiseaseSummary } from "@/lib/types";

const FEATURED = ["apple-scab", "apple-marssonina-blotch", "peach-leaf-curl", "mango-anthracnose", "citrus-canker", "walnut-anthracnose"];

export function DiseasesPreview() {
  const { t } = useLanguage();
  const { data, status, error, reload } = useApi<{ diseases: DiseaseSummary[] }>(
    withQuery("/api/diseases", { ids: FEATURED.join(",") }),
  );

  return (
    <section className="bg-white py-12 sm:py-20 lg:py-24" aria-labelledby="diseases-preview">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow={t.home.diseasesEyebrow}
            title={t.home.diseasesTitle}
            subtitle={t.home.diseasesSubtitle}
            action={
              <Button asChild variant="outline">
                <Link href="/diseases">
                  {t.home.diseasesAll} <ArrowRight />
                </Link>
              </Button>
            }
          />
        </Reveal>
        <div className="mt-10">
          {status === "error" && !data ? (
            <ErrorState error={error} onRetry={reload} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {data
                ? data.diseases.map((d, i) => (
                    <Reveal key={d.id} delay={(i % 3) * 0.06} className="h-full">
                      <DiseaseCard disease={d} />
                    </Reveal>
                  ))
                : Array.from({ length: 6 }, (_, i) => <DiseaseCardSkeleton key={i} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
