"use client";

import { ChevronRight, History } from "lucide-react";
import Link from "next/link";
import { CategoryBadge } from "@/components/shared/category-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiagnosisListItem } from "@/lib/types";
import { DeleteDiagnosisButton } from "./delete-diagnosis-button";

/** This browser's recent scans, from GET /api/diagnoses. */
export function DiagnosisHistory() {
  const { t, l, lang } = useLanguage();
  const { status, data, error, reload } = useApi<{ diagnoses: DiagnosisListItem[] }>("/api/diagnoses");
  const items = data?.diagnoses;
  const format = new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "medium", timeStyle: "short" });

  return (
    <section aria-labelledby="history-title">
      <h2 id="history-title" className="text-2xl font-bold text-ink">{t.diagnosis.historyTitle}</h2>
      <p className="mt-1 text-sm text-muted">{t.diagnosis.historySubtitle}</p>
      <div className="mt-5">
        {status === "error" && !items ? (
          <ErrorState error={error} onRetry={reload} />
        ) : !items ? (
          <ul className="space-y-3">
            {Array.from({ length: 3 }, (_, i) => (
              <li key={i} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-3">
                <Skeleton className="size-16 shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              </li>
            ))}
          </ul>
        ) : items.length === 0 ? (
          <EmptyState icon={History} title={t.diagnosis.historyEmptyTitle} body={t.diagnosis.historyEmptyBody} className="py-10" />
        ) : (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-2 rounded-2xl border border-line bg-white p-3 shadow-card transition-shadow hover:shadow-lift">
                <Link href={`/diagnosis/${item.id}`} className="flex min-w-0 flex-1 items-center gap-4 rounded-xl focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none">
                  {/* eslint-disable-next-line @next/next/no-img-element -- dynamic API image */}
                  <img src={item.imageUrl} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl bg-cream object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">
                      {item.disease
                        ? l(item.disease.name, item.disease.hindiName)
                        : item.outcome && item.outcome !== "MATCH" && item.outcome !== "NO_RECORDS"
                          ? t.diagnosis.outcome[item.outcome].short
                          : t.diagnosis.noMatchTitle}
                    </p>
                    <p className="truncate text-sm text-muted">
                      {l(item.crop.name, item.crop.hindiName)} · {t.plantPart[item.affectedPart]} · {format.format(new Date(item.createdAt))}
                    </p>
                    <div className="mt-1 flex gap-1.5">
                      {item.isDemo && <Badge variant="sun">{t.common.demo}</Badge>}
                      {item.disease && <CategoryBadge category={item.disease.category} />}
                    </div>
                  </div>
                  <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden />
                </Link>
                <DeleteDiagnosisButton id={item.id} onDeleted={reload} compact />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
