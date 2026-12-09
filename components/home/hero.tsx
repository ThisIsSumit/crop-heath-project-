"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FlaskConical, MapPin, ScanLine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/provider";

const EASE = [0.32, 0.72, 0, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export function Hero() {
  const { t, lang } = useLanguage();
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-leaf-soft blur-3xl" />
      <div className="container-page relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-16">
        <div>
          <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white px-3 py-1.5 text-sm font-semibold text-forest shadow-card">
            <MapPin className="size-4 text-leaf" aria-hidden /> {t.hero.eyebrow}
          </motion.p>
          <motion.h1 {...rise(0.08)} className="mt-5 max-w-[680px] text-4xl font-bold text-ink sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </motion.h1>
          <motion.p {...rise(0.14)} className="mt-3 text-xl font-semibold text-leaf sm:text-2xl" lang={lang === "en" ? "hi" : "en"}>
            {t.hero.tagline}
          </motion.p>
          <motion.p {...rise(0.2)} className="mt-5 max-w-[680px] text-lg text-muted">
            {t.hero.subtitle}
          </motion.p>
          <motion.div {...rise(0.28)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#scanner">
                <ScanLine className="size-5" /> {t.hero.ctaScan}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/crops">
                {t.hero.ctaExplore} <ArrowRight />
              </Link>
            </Button>
          </motion.div>
          <motion.ul {...rise(0.34)} className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted">
            {t.hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-leaf" aria-hidden /> {item}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[6/5]">
            <Image
              src="/images/site/hero-orchard.jpg"
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
            className="absolute -bottom-6 -left-3 w-[38%] overflow-hidden rounded-3xl border-4 border-cream shadow-lift sm:-left-8"
          >
            <div className="relative aspect-[3/4]">
              <Image src="/images/site/hero-harvest.jpg" alt={t.hero.image2Alt} fill sizes="(min-width: 1024px) 15vw, 38vw" className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
            className="absolute -top-4 -right-2 hidden w-60 rounded-2xl border border-line bg-white/95 p-4 shadow-lift backdrop-blur sm:block lg:-right-6"
            aria-hidden
          >
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#8a6508]">
              <FlaskConical className="size-3.5" /> {t.hero.previewLabel}
            </p>
            <p className="mt-2 font-bold text-ink">{t.hero.previewDisease}</p>
            <p className="text-xs text-muted">{t.hero.previewMeta}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream">
              <div className="h-full w-[74%] rounded-full bg-leaf" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
