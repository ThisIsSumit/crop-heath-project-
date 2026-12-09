"use client";

import { SearchX } from "lucide-react";
import { DiseaseCard, DiseaseCardSkeleton } from "@/components/diseases/disease-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { FilterChips } from "@/components/shared/filter-chips";
import { SearchInput } from "@/components/shared/search-input";
import { SectionHeading } from "@/components/shared/section-heading";
import { useQueryState } from "@/components/shared/use-query-state";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApi, withQuery } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import { DISEASE_CATEGORIES, type CropSummary, type DiseaseCategory, type DiseaseSummary } from "@/lib/types";

type DiseasesResponse = { diseases: DiseaseSummary[]; categoryCounts: Partial<Record<DiseaseCategory, number>> };

export function DiseaseLibrary() {
  const { t, l } = useLanguage();
  const [query, setQuery] = useQueryState(["q", "crop", "category"] as const);
  const category = (DISEASE_CATEGORIES as readonly string[]).includes(query.category) ? (query.category as DiseaseCategory) : "";

  const cropsQuery = useApi<{ crops: CropSummary[] }>("/api/crops");
  const coveredCrops = cropsQuery.data?.crops.filter((c) => c.diseaseCount > 0) ?? [];
  const { status, data, error, reload } = useApi<DiseasesResponse>(
    withQuery("/api/diseases", { q: query.q, crop: query.crop, category }),
  );
  const diseases = data?.diseases;
  const counts = data?.categoryCounts ?? {};
  const total = Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0);

  return (
    <section className="container-page py-10 sm:py-14">
      <SectionHeading as="h1" eyebrow={t.nav.diseases} title={t.diseasesPage.title} subtitle={t.diseasesPage.subtitle} />

      <div className="mt-8 grid gap-3 md:grid-cols-[1fr_16rem]">
        <SearchInput value={query.q} onChange={(q) => setQuery({ q })} placeholder={t.diseasesPage.search} />
        <Select value={query.crop || "ALL"} onValueChange={(v) => setQuery({ crop: v === "ALL" ? "" : v })}>
          <SelectTrigger aria-label={t.diseasesPage.cropFilter}>
            <SelectValue placeholder={t.diseasesPage.allCrops} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">{t.diseasesPage.allCrops}</SelectItem>
            {coveredCrops.map((crop) => (
              <SelectItem key={crop.slug} value={crop.slug}>
                {l(crop.name, crop.hindiName)} ({crop.diseaseCount})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4">
        <FilterChips
          label={t.diseasesPage.categoryFilter}
          layoutId="disease-cat"
          value={category || "ALL"}
          onChange={(v) => setQuery({ category: v === "ALL" ? "" : v })}
          options={[
            { value: "ALL", label: t.common.all, count: data ? total : undefined },
            ...DISEASE_CATEGORIES.map((c) => ({ value: c, label: t.diseaseCategory[c], count: data ? (counts[c] ?? 0) : undefined })),
          ]}
        />
      </div>

      <p className="mt-6 text-sm font-medium text-muted" aria-live="polite">
        {diseases ? t.diseasesPage.results(diseases.length) : " "}
      </p>

      <div className="mt-4">
        {status === "error" && !diseases ? (
          <ErrorState error={error} onRetry={reload} />
        ) : !diseases ? (
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <DiseaseCardSkeleton key={i} />
            ))}
          </div>
        ) : diseases.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={t.diseasesPage.emptyTitle}
            body={t.diseasesPage.emptyBody}
            action={
              <Button variant="outline" onClick={() => setQuery({ q: "", crop: "", category: "" })}>
                {t.common.clearFilters}
              </Button>
            }
          />
        ) : (
          <div className={`grid gap-3 transition-opacity sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 ${status === "loading" ? "opacity-60" : ""}`}>
            {diseases.map((disease) => (
              <DiseaseCard key={disease.id} disease={disease} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
