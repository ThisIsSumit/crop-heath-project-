"use client";

import { BookMarked, Languages, Mountain, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Reveal, RevealLi } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/lib/i18n/provider";

const ICONS = [Mountain, Languages, BookMarked, ShieldCheck];

export function WhySection() {
  const { t } = useLanguage();
  return (
    <section className="container-page py-12 sm:py-20 lg:py-24" aria-labelledby="why">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-last lg:order-first">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="/images/site/snow-orchard.jpg"
              alt={t.home.whyImageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <SectionHeading eyebrow={t.home.whyEyebrow} title={t.home.whyTitle} />
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {t.home.why.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <RevealLi key={item.title} delay={i * 0.08}>
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-leaf-soft text-forest">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-muted">{item.body}</p>
                </RevealLi>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
