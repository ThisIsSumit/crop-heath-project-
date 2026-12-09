"use client";

import { Apple, Ellipsis, Leaf, Shovel, Sprout, TreeDeciduous, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/provider";
import { PLANT_PARTS, type PlantPart } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS: Record<PlantPart, LucideIcon> = {
  LEAF: Leaf,
  FRUIT: Apple,
  STEM: Sprout,
  BRANCH: TreeDeciduous,
  ROOT: Shovel,
  OTHER: Ellipsis,
};

/** Large, tappable radio cards for choosing the affected plant part. */
export function PartPicker({
  value,
  onChange,
  invalid,
  labelledBy,
}: {
  value: PlantPart | undefined;
  onChange: (part: PlantPart) => void;
  invalid?: boolean;
  labelledBy: string;
}) {
  const { t } = useLanguage();
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} aria-invalid={invalid || undefined} className="grid grid-cols-3 gap-2">
      {PLANT_PARTS.map((part) => {
        const Icon = ICONS[part];
        const selected = value === part;
        return (
          <button
            key={part}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(part)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none active:scale-[0.97]",
              selected
                ? "border-forest bg-forest text-white shadow-card"
                : "border-line bg-white text-ink hover:border-leaf hover:bg-leaf-soft",
              invalid && !selected && "border-destructive/50",
            )}
          >
            <Icon className={cn("size-5", selected ? "text-sun" : "text-leaf")} aria-hidden />
            {t.plantPart[part]}
          </button>
        );
      })}
    </div>
  );
}
