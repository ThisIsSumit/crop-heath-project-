"use client";

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n/provider";
import { CROP_CATEGORIES, type CropSummary } from "@/lib/types";

/** Crop dropdown grouped by category; options come from GET /api/crops. */
export function CropSelect({
  id,
  crops,
  loading,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  id: string;
  crops: CropSummary[] | undefined;
  loading: boolean;
  value: string | undefined;
  onChange: (slug: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const { t, l } = useLanguage();
  if (loading && !crops) return <Skeleton className="h-12" aria-label={t.scanner.cropLoading} />;

  return (
    <Select value={value ?? ""} onValueChange={onChange}>
      <SelectTrigger id={id} aria-invalid={invalid || undefined} aria-describedby={describedBy}>
        <SelectValue placeholder={t.scanner.cropPlaceholder} />
      </SelectTrigger>
      <SelectContent>
        {CROP_CATEGORIES.map((category) => {
          const group = crops?.filter((c) => c.category === category) ?? [];
          if (group.length === 0) return null;
          return (
            <SelectGroup key={category}>
              <SelectLabel>{t.cropCategory[category]}</SelectLabel>
              {group.map((crop) => (
                <SelectItem key={crop.slug} value={crop.slug}>
                  {l(crop.name, crop.hindiName)}
                  <span className="ml-2 text-sm text-muted">{l(crop.hindiName, crop.name)}</span>
                </SelectItem>
              ))}
            </SelectGroup>
          );
        })}
      </SelectContent>
    </Select>
  );
}
