"use client";

import { motion } from "framer-motion";
import { LANGUAGES, type Lang } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const LABELS: Record<Lang, { short: string; full: string }> = {
  en: { short: "EN", full: "English" },
  hi: { short: "हिं", full: "हिंदी" },
};

/**
 * Two option segmented switch between English and Hindi.
 * With `collapse`, screens narrower than 400px get a single 44px button that
 * flips to the other language, so the header still fits a 320px phone.
 */
export function LanguageToggle({
  className,
  layoutId = "lang-pill",
  collapse = false,
}: {
  className?: string;
  layoutId?: string;
  collapse?: boolean;
}) {
  const { lang, setLang, t } = useLanguage();
  const other: Lang = lang === "en" ? "hi" : "en";
  return (
    <>
      {collapse && (
        <button
          type="button"
          onClick={() => setLang(other)}
          lang={other}
          title={LABELS[other].full}
          aria-label={`${t.nav.language}: ${LABELS[other].full}`}
          className="inline-flex size-11 items-center justify-center rounded-full border border-forest/15 bg-white text-sm font-semibold text-forest transition-colors duration-300 hover:bg-forest-soft focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none min-[400px]:hidden"
        >
          <span aria-hidden>{LABELS[other].short}</span>
        </button>
      )}
      <SegmentedToggle className={cn(collapse && "hidden min-[400px]:inline-flex", className)} layoutId={layoutId} />
    </>
  );
}

function SegmentedToggle({ className, layoutId }: { className?: string; layoutId: string }) {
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
              "relative z-10 inline-flex h-10 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none",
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
