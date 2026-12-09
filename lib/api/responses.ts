import { NextResponse } from "next/server";

/** Catalogue data changes only when the seed runs, so CDNs may cache it briefly. */
export function catalogueJson<T>(body: T) {
  return NextResponse.json(body, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600" },
  });
}

/** Per-visitor data must never be shared through a cache. */
export function privateJson<T>(body: T, init?: { status?: number }) {
  return NextResponse.json(body, { status: init?.status ?? 200, headers: { "Cache-Control": "private, no-store" } });
}
