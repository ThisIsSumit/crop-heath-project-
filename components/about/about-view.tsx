"use client";

import { ChevronDown, ExternalLink, FlaskConical, Languages, Mountain, Target } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/shared/reveal";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/api/client";
import { INFORMATION_SOURCES } from "@/lib/content/information-sources";
import siteCredits from "@/lib/content/site-image-credits.json";
import { useLanguage } from "@/lib/i18n/provider";
import type { CropSummary, DiseaseSummary } from "@/lib/types";

const SECTION_ICONS = [Target, Mountain, Languages, FlaskConical];
/** The full list runs to 60+ rows; show a short list first so the page stays scannable on phones. */
const CREDITS_PREVIEW = 8;

type CreditRow = { key: string; label: string; credit: string; sourceUrl: string | null };

export function AboutView() {
  const { t, l } = useLanguage();
  const crops = useApi<{ crops: CropSummary[] }>("/api/crops");
  const diseases = useApi<{ diseases: DiseaseSummary[] }>("/api/diseases");
  const [showAllCredits, setShowAllCredits] = useState(false);

  const credits: CreditRow[] | null =
    crops.data && diseases.data
      ? [
          ...Object.entries(siteCredits).map(([key, c]) => ({ key, label: key.replace("site:", ""), credit: c.credit, sourceUrl: c.sourceUrl })),
          ...crops.data.crops
            .filter((c) => c.imageCredit)
            .map((c) => ({ key: `crop-${c.slug}`, label: l(c.name, c.hindiName), credit: c.imageCredit!, sourceUrl: c.imageSourceUrl })),
          ...diseases.data.diseases
            .filter((d) => d.imageCredit)
            .map((d) => ({ key: `disease-${d.id}`, label: l(d.name, d.hindiName), credit: d.imageCredit!, sourceUrl: d.imageSourceUrl })),
        ]
      : null;

  return (
    <div className="pb-8">
      <section className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="mb-2 text-sm font-semibold tracking-wide text-leaf uppercase">{t.about.eyebrow}</p>
          <h1 className="max-w-[680px] text-title font-bold text-ink">{t.about.title}</h1>
          <p className="mt-5 max-w-[680px] text-lg text-muted">{t.about.intro}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src="/images/site/hero-harvest.jpg" alt={t.hero.image2Alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="container-page grid gap-5 md:grid-cols-2" aria-label={t.about.title}>
        {t.about.sections.map((s, i) => {
          const Icon = SECTION_ICONS[i];
          const isPrototype = i === 3;
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.08}>
              <article className={`h-full rounded-3xl border p-6 shadow-card sm:p-8 ${isPrototype ? "border-sun bg-sun-soft/60" : "border-line bg-white"}`}>
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-leaf-soft text-forest">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-4 text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-2 text-muted">{s.body}</p>
              </article>
            </Reveal>
          );
        })}
      </section>

      <section className="container-page mt-16" aria-labelledby="sources">
        <h2 id="sources" className="text-heading font-bold text-ink">{t.about.sourcesTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{t.about.sourcesBody}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {INFORMATION_SOURCES.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                title={t.common.newTab}
                className="flex h-full items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-leaf hover:bg-leaf-soft/40"
              >
                <span className="font-semibold text-ink">{l(s.name, s.hindiName)}</span>
                <ExternalLink className="mt-1 size-4 shrink-0 text-muted" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-16" aria-labelledby="disclaimer">
        <div className="rounded-3xl bg-forest p-6 text-white sm:p-8">
          <h2 id="disclaimer" className="text-xl font-bold text-sun">{t.about.disclaimerTitle}</h2>
          <p className="mt-2 text-white/85">{t.footer.disclaimer}</p>
        </div>
      </section>

      <section id="credits" className="container-page mt-16 scroll-mt-24" aria-labelledby="credits-title">
        <h2 id="credits-title" className="text-heading font-bold text-ink">{t.about.creditsTitle}</h2>
        <p className="mt-2 max-w-2xl text-muted">{t.about.creditsBody}</p>
        <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white">
          {credits ? (
            <ul id="credits-list" className="divide-y divide-line">
              {(showAllCredits ? credits : credits.slice(0, CREDITS_PREVIEW)).map((c) => (
                <li key={c.key} className="flex flex-col gap-0.5 px-4 py-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5 sm:py-3">
                  <span className="font-semibold text-ink">{c.label}</span>
                  {c.sourceUrl ? (
                    <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-muted underline-offset-2 hover:text-forest hover:underline sm:py-0 sm:text-right" title={t.common.newTab}>
                      {c.credit}
                    </a>
                  ) : (
                    <span className="text-muted">{c.credit}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {credits && credits.length > CREDITS_PREVIEW && (
            <button
              type="button"
              aria-expanded={showAllCredits}
              aria-controls="credits-list"
              onClick={() => setShowAllCredits((v) => !v)}
              className="flex min-h-12 w-full items-center justify-center gap-2 border-t border-line px-4 text-sm font-semibold text-forest transition-colors hover:bg-leaf-soft/50 focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none focus-visible:ring-inset"
            >
              {showAllCredits ? t.about.creditsShowLess : t.about.creditsShowAll(credits.length)}
              <ChevronDown className={`size-4 transition-transform duration-300 ${showAllCredits ? "rotate-180" : ""}`} aria-hidden />
            </button>
          )}
          {!credits && (
            <div className="space-y-3 p-5">
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="h-5" />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
