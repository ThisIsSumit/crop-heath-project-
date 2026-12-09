"use client";

import { Bug, Leaf, Microscope, Sparkles, Waves } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n/provider";
import type { DiseaseCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

export const CATEGORY_ICONS = {
  FUNGAL: Sparkles,
  BACTERIAL: Microscope,
  VIRAL: Waves,
  PEST: Bug,
  OTHER: Leaf,
} as const;

export function CategoryBadge({ category, className }: { category: DiseaseCategory; className?: string }) {
  const { t } = useLanguage();
  const Icon = CATEGORY_ICONS[category];
  return (
    <Badge variant={category} className={cn(className)}>
      <Icon aria-hidden /> {t.diseaseCategory[category]}
    </Badge>
  );
}
