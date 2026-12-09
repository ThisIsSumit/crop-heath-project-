"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiErrorBody, ApiErrorCode } from "@/lib/types";

/** Error thrown by `apiFetch`; `code` maps to a translated message in the UI. */
export class ClientApiError extends Error {
  constructor(
    public readonly code: ApiErrorCode | "NETWORK",
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function apiFetch<T>(input: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(input, { ...init, headers: { Accept: "application/json", ...init?.headers } });
  } catch (error) {
    if ((error as Error).name === "AbortError") throw error;
    throw new ClientApiError("NETWORK", 0, "Network request failed");
  }

  if (response.status === 204) return undefined as T;

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const err = (body as ApiErrorBody | null)?.error;
    throw new ClientApiError(err?.code ?? "INTERNAL_ERROR", response.status, err?.message ?? response.statusText);
  }
  return body as T;
}

/**
 * Catalogue data (crops, diseases) is read-only, so identical GETs made by several
 * sections of one page share a single request for a short while.
 * Per-visitor data (/api/diagnoses) is never cached.
 */
const CACHE_MS = 60_000;
const cache = new Map<string, { at: number; promise: Promise<unknown> }>();

function cachedGet<T>(url: string, signal: AbortSignal): Promise<T> {
  if (url.startsWith("/api/diagnoses")) return apiFetch<T>(url, { signal });
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.promise as Promise<T>;
  const promise = apiFetch<T>(url);
  cache.set(url, { at: Date.now(), promise });
  promise.catch(() => cache.delete(url));
  return promise;
}

type ApiState<T> =
  | { status: "loading"; data: T | undefined; error: null }
  | { status: "success"; data: T; error: null }
  | { status: "error"; data: T | undefined; error: ClientApiError };

/**
 * Minimal data hook: fetches `url` from our API routes, re-fetches when it
 * changes, cancels stale requests and exposes a `reload` for retry buttons.
 * Pass `null` to skip fetching.
 */
export function useApi<T>(url: string | null) {
  const [state, setState] = useState<ApiState<T>>({ status: "loading", data: undefined, error: null });
  const [nonce, setNonce] = useState(0);
  const lastData = useRef<T | undefined>(undefined);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    setState({ status: "loading", data: lastData.current, error: null });
    if (nonce > 0) cache.delete(url); // a retry must hit the network again
    cachedGet<T>(url, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        lastData.current = data;
        setState({ status: "success", data, error: null });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted || (error as Error).name === "AbortError") return;
        const apiError =
          error instanceof ClientApiError ? error : new ClientApiError("INTERNAL_ERROR", 0, String(error));
        setState({ status: "error", data: lastData.current, error: apiError });
      });
    return () => controller.abort();
  }, [url, nonce]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { ...state, reload };
}

/** Builds a query string, dropping empty values. */
export function withQuery(path: string, params: Record<string, string | undefined | null>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  const qs = search.toString();
  return qs ? `${path}?${qs}` : path;
}
