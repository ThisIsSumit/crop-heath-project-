import "server-only";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Anonymous per-browser key so a visitor can see their own recent scans without
 * an account. It is an httpOnly cookie, never exposed to page scripts.
 */
const COOKIE = "pss_client";
const ONE_YEAR = 60 * 60 * 24 * 365;

export async function readClientKey(): Promise<string | undefined> {
  const value = (await cookies()).get(COOKIE)?.value;
  return value && /^[a-f0-9]{32}$/.test(value) ? value : undefined;
}

export async function getOrCreateClientKey(): Promise<string> {
  const existing = await readClientKey();
  if (existing) return existing;
  const key = randomBytes(16).toString("hex");
  (await cookies()).set(COOKIE, key, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ONE_YEAR,
  });
  return key;
}
