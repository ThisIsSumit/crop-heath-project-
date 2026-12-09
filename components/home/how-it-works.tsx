"use client";

import { BookOpenText, Camera, Sprout } from "lucide-react";
import { Reveal, RevealLi } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/lib/i18n/provider";

const ICONS = [Sprout, Camera, BookOpenText];

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section className="container-page py-12 sm:py-20 lg:py-24" aria-labelledby="how">
      <Reveal>
        <SectionHeading eyebrow={t.home.howEyebrow} title={t.home.howTitle} className="sm:items-start" />
      </Reveal>
      <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
        <span aria-hidden className="absolute top-7 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-forest/15 md:block" />
        {t.home.how.map((step, i) => {
          const Icon = ICONS[i];
          return (
            <RevealLi key={step.title} delay={i * 0.1} className="relative flex flex-col items-start md:items-center md:text-center">
                <span className="relative inline-flex size-14 items-center justify-center rounded-2xl bg-forest text-sun shadow-lift">
                  <Icon className="size-6" aria-hidden />
                  <span className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-sun text-xs font-bold text-ink">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 max-w-xs text-muted">{step.body}</p>
            </RevealLi>
          );
        })}
      </ol>
    </section>
  );
}
