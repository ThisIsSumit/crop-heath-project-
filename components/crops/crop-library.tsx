"use client";

import { SearchX } from "lucide-react";
import { CropCard, CropCardSkeleton } from "@/components/crops/crop-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { FilterChips } from "@/components/shared/filter-chips";
import { SearchInput } from "@/components/shared/search-input";
import { SectionHeading } from "@/components/shared/section-heading";
import { useQueryState } from "@/components/shared/use-query-state";
import { Button } from "@/components/ui/button";
import { useApi, withQuery } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import { CROP_CATEGORIES, type CropCategory, type CropSummary } from "@/lib/types";

export function CropLibrary() {
  const { t } = useLanguage();
  const [query, setQuery] = useQueryState(["q", "category"] as const);
  const category = (CROP_CATEGORIES as readonly string[]).includes(query.category) ? (query.category as CropCategory) : "";
  const { status, data, error, reload } = useApi<{ crops: CropSummary[] }>(withQuery("/api/crops", { q: query.q, category }));
  const crops = data?.crops;

  return (
    <section className="container-page py-10 sm:py-14">
      <SectionHeading as="h1" eyebrow={t.nav.crops} title={t.cropsPage.title} subtitle={t.cropsPage.subtitle} />

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-center">
        <SearchInput value={query.q} onChange={(q) => setQuery({ q })} placeholder={t.cropsPage.search} />
        <FilterChips
          label={t.diseasesPage.categoryFilter}
          layoutId="crop-cat"
          value={category || "ALL"}
          onChange={(v) => setQuery({ category: v === "ALL" ? "" : v })}
          options={[{ value: "ALL", label: t.common.all }, ...CROP_CATEGORIES.map((c) => ({ value: c, label: t.cropCategory[c] }))]}
        />
      </div>

      <p className="mt-6 text-sm font-medium text-muted" aria-live="polite">
        {crops ? t.cropsPage.results(crops.length) : " "}
      </p>

      <div className="mt-4">
        {status === "error" && !crops ? (
          <ErrorState error={error} onRetry={reload} />
        ) : !crops ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <CropCardSkeleton key={i} />
            ))}
          </div>
        ) : crops.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={t.cropsPage.emptyTitle}
            body={t.cropsPage.emptyBody}
            action={
              <Button variant="outline" onClick={() => setQuery({ q: "", category: "" })}>
                {t.common.clearFilters}
              </Button>
            }
          />
        ) : (
          <div className={`grid grid-cols-2 gap-3 transition-opacity sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 ${status === "loading" ? "opacity-60" : ""}`}>
            {crops.map((crop, i) => (
              <CropCard key={crop.slug} crop={crop} priority={i < 4} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
