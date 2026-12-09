"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { apiFetch, ClientApiError } from "@/lib/api/client";
import { useLanguage } from "@/lib/i18n/provider";

/** Confirms, then calls DELETE /api/diagnoses/:id. */
export function DeleteDiagnosisButton({
  id,
  onDeleted,
  compact = false,
}: {
  id: string;
  onDeleted: () => void;
  compact?: boolean;
}) {
  const { t } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remove = async () => {
    setBusy(true);
    setError(null);
    try {
      await apiFetch<void>(`/api/diagnoses/${id}`, { method: "DELETE" });
      onDeleted();
    } catch (e) {
      setError(e instanceof ClientApiError ? t.errors[e.code] : t.errors.INTERNAL_ERROR);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          {compact ? (
            <Button variant="ghost" size="icon" className="size-11 text-muted hover:text-destructive sm:size-9" aria-label={t.diagnosis.delete} disabled={busy}>
              <Trash2 />
            </Button>
          ) : (
            <Button variant="outline" disabled={busy} className="w-full sm:w-auto">
              <Trash2 /> {busy ? t.diagnosis.deleting : t.diagnosis.delete}
            </Button>
          )}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle className="text-xl font-bold text-ink">{t.diagnosis.deleteConfirm}</AlertDialogTitle>
          <AlertDialogDescription className="mt-2 text-muted">{t.diagnosis.historySubtitle}</AlertDialogDescription>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AlertDialogCancel>{t.diagnosis.deleteNo}</AlertDialogCancel>
            <AlertDialogAction onClick={remove}>{t.diagnosis.deleteYes}</AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
