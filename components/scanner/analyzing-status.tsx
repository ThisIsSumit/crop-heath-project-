"use client";

import { motion } from "framer-motion";
import { Check, Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

/** Step list shown while the diagnosis request runs. */
export function AnalyzingStatus() {
  const { t } = useLanguage();
  const steps = t.scanner.analyzingSteps;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((i) => Math.min(i + 1, steps.length - 1)), 700);
    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <motion.ol
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-2 rounded-2xl bg-leaf-soft p-4"
      aria-live="polite"
    >
      {steps.map((step, i) => (
        <li key={step} className={cn("flex items-center gap-3 text-sm font-medium", i <= active ? "text-forest" : "text-muted/70")}>
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-white">
            {i < active ? (
              <Check className="size-4 text-leaf" aria-hidden />
            ) : i === active ? (
              <Loader className="size-4 animate-spin text-forest" aria-hidden />
            ) : (
              <span className="size-1.5 rounded-full bg-muted/40" />
            )}
          </span>
          {step}
        </li>
      ))}
    </motion.ol>
  );
}
