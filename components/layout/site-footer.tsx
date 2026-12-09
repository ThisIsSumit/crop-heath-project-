"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "@/components/shared/logo";
import { INFORMATION_SOURCES } from "@/lib/content/information-sources";
import { useLanguage } from "@/lib/i18n/provider";
import { NAV_LINKS } from "./nav-links";

export function SiteFooter() {
  const { t, l } = useLanguage();
  return (
    <footer className="mt-16 bg-forest-deep text-white/85 sm:mt-24">
      <div className="container-page grid gap-10 py-12 sm:py-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <LogoMark className="size-10 ring-1 ring-white/15 rounded-xl" />
            <span className="flex flex-col leading-tight">
              <span lang="hi" className="font-devanagari text-lg font-bold text-white">फल स्वास्थ्य साथी</span>
              <span className="text-xs text-white/60">Phal Swasthya Saathi</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/70">{t.footer.tagline}</p>
          <div className="mt-5 text-sm">
            <h2 className="font-semibold tracking-wide text-sun uppercase">{t.footer.developerContact}</h2>
            <p className="mt-2 text-white/70">Stuti Sood</p>
            <a
              href="mailto:stutisood2005@gmail.com"
              className="mt-1 inline-block text-white/70 hover:text-white hover:underline underline-offset-4"
            >
              stutisood2005@gmail.com
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="text-sm font-semibold tracking-wide text-sun uppercase">{t.footer.explore}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 text-sm md:mt-4 md:block md:space-y-2">
            {NAV_LINKS.map(({ href, key }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4 lg:min-h-0">{t.nav[key]}</Link>
              </li>
            ))}
            <li>
              <Link href="/diagnosis" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4 lg:min-h-0">{t.nav.scan}</Link>
            </li>
            <li>
              <Link href="/about#credits" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4 lg:min-h-0">{t.footer.credits}</Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-6">
          <h2 className="text-sm font-semibold tracking-wide text-sun uppercase">{t.footer.sources}</h2>
          <ul className="mt-3 grid gap-x-6 text-sm sm:grid-cols-2 md:mt-4 md:gap-y-2">
            {INFORMATION_SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 py-2.5 hover:text-white lg:py-0 hover:underline underline-offset-4" title={t.common.newTab}>
                  <span>{l(s.name, s.hindiName)}</span>
                  <ExternalLink className="mt-0.5 size-3 shrink-0 opacity-60" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/60 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl">{t.footer.disclaimer}</p>
          <p className="shrink-0">© {new Date().getFullYear()} {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
