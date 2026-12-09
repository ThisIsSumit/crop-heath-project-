"use client";

import { CloudOff, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ClientApiError } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

/** Inline, translated error panel with a retry button. */
export function ErrorState({ error, onRetry, className }: { error: ClientApiError | null; onRetry?: () => void; className?: string }) {
  const { t } = useLanguage();
  const message = error ? (t.errors[error.code] ?? t.errors.INTERNAL_ERROR) : t.errors.INTERNAL_ERROR;
  return (
    <div role="alert" className={cn("flex flex-col items-center rounded-3xl border border-[#f1c9c3] bg-[#fdf3f1] px-6 py-10 text-center", className)}>
      <CloudOff className="mb-3 size-8 text-destructive" aria-hidden />
      <h3 className="text-lg font-semibold text-ink">{t.errors.loadTitle}</h3>
      <p className="mt-1 max-w-md text-muted">{message}</p>
      {onRetry && (
        <Button variant="outline" className="mt-5" onClick={onRetry}>
          <RotateCcw /> {t.common.retry}
        </Button>
      )}
    </div>
  );
}
