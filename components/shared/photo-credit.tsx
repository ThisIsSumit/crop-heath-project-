"use client";

import { useLanguage } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

/** Small attribution line for openly licensed photos. */
export function PhotoCredit({ credit, sourceUrl, className }: { credit: string | null; sourceUrl: string | null; className?: string }) {
  const { t } = useLanguage();
  if (!credit) return null;
  const text = `${t.common.photoCredit}: ${credit}`;
  return (
    <p className={cn("text-xs text-muted", className)}>
      {sourceUrl ? (
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline" title={t.common.newTab}>
          {text}
        </a>
      ) : (
        text
      )}
    </p>
  );
}
