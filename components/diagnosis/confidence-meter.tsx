"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/provider";
import { formatPercent } from "@/lib/utils";

/** Confidence bar. Demo results are labelled as simulated values. */
export function ConfidenceMeter({ value, isDemo }: { value: number; isDemo: boolean }) {
  const { t } = useLanguage();
  const labels = isDemo ? t.diagnosis : t.diagnosis.model;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold text-muted">{labels.confidence}</span>
        <span className="text-2xl font-bold text-forest tabular-nums">{formatPercent(value)}</span>
      </div>
      <div
        className="mt-2 h-3 overflow-hidden rounded-full bg-[repeating-linear-gradient(135deg,#eceee4_0_6px,#f5f6ef_6px_12px)]"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value * 100)}
        aria-label={labels.confidence}
      >
        <motion.div
          className="h-full rounded-full bg-[repeating-linear-gradient(135deg,#6d9f58_0_6px,#5d8d49_6px_12px)]"
          initial={{ width: 0 }}
          animate={{ width: `${Math.round(value * 100)}%` }}
          transition={{ duration: 1, ease: [0.32, 0.72, 0, 1], delay: 0.2 }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">{labels.confidenceNote}</p>
    </div>
  );
}
