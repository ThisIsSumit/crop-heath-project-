import type { Dictionary } from "@/lib/i18n/en";

export const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/crops", key: "crops" },
  { href: "/diseases", key: "diseases" },
  { href: "/about", key: "about" },
] as const satisfies ReadonlyArray<{ href: string; key: keyof Dictionary["nav"] }>;

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
