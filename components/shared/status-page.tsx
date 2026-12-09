"use client";

import { Home, RotateCcw } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/provider";

/** Branded full page message used by 404 and error boundaries. */
export function StatusPage({ kind, onRetry }: { kind: "notFound" | "error"; onRetry?: () => void }) {
  const { t } = useLanguage();
  const copy = kind === "notFound" ? t.notFound : t.errorPage;
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <LogoMark className="size-16" />
      <p className="mt-6 text-sm font-semibold tracking-wide text-leaf uppercase">{kind === "notFound" ? "404" : "500"}</p>
      <h1 className="mt-2 max-w-xl text-3xl font-bold text-ink sm:text-4xl">{copy.title}</h1>
      <p className="mt-3 max-w-md text-muted">{copy.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <Button variant="outline" onClick={onRetry}>
            <RotateCcw /> {t.common.retry}
          </Button>
        )}
        <Button asChild>
          <Link href="/">
            <Home /> {t.common.backHome}
          </Link>
        </Button>
      </div>
    </section>
  );
}
