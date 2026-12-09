"use client";

import { useEffect } from "react";
import { StatusPage } from "@/components/shared/status-page";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return <StatusPage kind="error" onRetry={reset} />;
}
