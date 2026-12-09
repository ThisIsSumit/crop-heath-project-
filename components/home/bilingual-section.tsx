"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiseaseDetail } from "@/lib/types";

const EXAMPLE_ID = "apple-scab";

/** Shows one real database record side by side in English and Hindi. */
export function BilingualSection() {
  const { t } = useLanguage();
  const { data } = useApi<{ disease: DiseaseDetail }>(`/api/diseases/${EXAMPLE_ID}`);
  const d = data?.disease;
  const columns = d
    ? [
        { lang: "en", label: "English", name: d.name, items: d.symptoms.slice(0, 3).map((s) => s.description) },
        { lang: "hi", label: "हिंदी", name: d.hindiName, items: d.symptoms.slice(0, 3).map((s) => s.hindiDescription) },
      ]
    : null;

  return (
    <section className="bg-leaf-soft/60 py-12 sm:py-20 lg:py-24" aria-labelledby="bilingual">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="mb-2 text-sm font-semibold tracking-wide text-leaf uppercase">{t.home.bilingualEyebrow}</p>
          <h2 id="bilingual" className="text-heading font-bold text-ink">{t.home.bilingualTitle}</h2>
          <p className="mt-4 text-lg text-muted">{t.home.bilingualBody}</p>
          <Button asChild className="mt-8">
            <Link href={`/diseases/${EXAMPLE_ID}`}>
              {t.home.bilingualCta} <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-3 text-xs font-semibold tracking-wide text-muted uppercase">{t.home.bilingualExample}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {columns
              ? columns.map((col) => (
                  <div key={col.lang} lang={col.lang} className="rounded-3xl border border-line bg-white p-6 shadow-card">
                    <span className="rounded-full bg-forest px-2.5 py-1 text-xs font-semibold text-white">{col.label}</span>
                    <h3 className={`mt-4 text-xl font-bold text-ink ${col.lang === "hi" ? "font-devanagari" : ""}`}>{col.name}</h3>
                    <ul className={`mt-4 space-y-3 text-sm text-ink/90 ${col.lang === "hi" ? "font-devanagari leading-relaxed" : ""}`}>
                      {col.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              : [0, 1].map((i) => <Skeleton key={i} className="h-72 rounded-3xl" />)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
