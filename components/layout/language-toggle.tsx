"use client";

import { motion } from "framer-motion";
import { LANGUAGES, type Lang } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const LABELS: Record<Lang, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  hi: { short: "हिं", full: "हिंदी" },
};

/** Two option segmented switch between English and Hindi. */
export function LanguageToggle({ className, layoutId = "lang-pill" }: { className?: string; layoutId?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="radiogroup" aria-label={t.nav.language} className={cn("relative inline-flex rounded-full border border-forest/15 bg-white p-1", className)}>
      {LANGUAGES.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={active}
            lang={code}
            title={LABELS[code].full}
            onClick={() => setLang(code)}
            className={cn(
              "relative z-10 min-w-11 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none",
              active ? "text-white" : "text-forest hover:text-forest-deep",
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-10 rounded-full bg-forest"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span aria-hidden>{LABELS[code].short}</span>
            <span className="sr-only">{LABELS[code].full}</span>
          </button>
        );
      })}
    </div>
  );
}
