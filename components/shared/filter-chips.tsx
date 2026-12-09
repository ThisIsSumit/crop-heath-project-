"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ChipOption<V extends string> = { value: V; label: string; count?: number };

/** Single select chip row (radio semantics), scrollable on small screens. */
export function FilterChips<V extends string>({
  options,
  value,
  onChange,
  label,
  layoutId,
}: {
  options: ChipOption<V>[];
  value: V;
  onChange: (value: V) => void;
  label: string;
  layoutId: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold sm:min-h-10 transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none",
              active ? "border-forest text-white" : "border-line bg-white text-ink hover:border-leaf hover:text-forest",
            )}
          >
            {active && (
              <motion.span layoutId={layoutId} className="absolute inset-0 -z-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
            )}
            <span className="relative">{option.label}</span>
            {option.count !== undefined && (
              <span className={cn("relative rounded-full px-1.5 text-xs", active ? "bg-white/20" : "bg-cream text-muted")}>{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
