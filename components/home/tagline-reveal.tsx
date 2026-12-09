"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/provider";

/** Large statement whose words light up one by one as it scrolls into view. */
export function TaglineReveal() {
  const { t, lang } = useLanguage();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = t.home.taglineWords.split(" ");

  return (
    <section className="bg-forest-deep py-24 sm:py-32" aria-label={t.home.taglineWords}>
      <div className="container-page">
        <p ref={ref} lang={lang} aria-hidden className="max-w-4xl text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          {words.map((word, i) => (
            <Word key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}
