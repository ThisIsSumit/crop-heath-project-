"use client";

import { motion } from "framer-motion";
import { Menu, ScanLine } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogoMark } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "./language-toggle";
import { NAV_LINKS, isActive } from "./nav-links";

export function SiteHeader() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur-xl supports-[backdrop-filter]:bg-cream/70">
      <a
        href="#main"
        className="sr-only rounded-full bg-forest text-sm font-semibold text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-2 sm:gap-4 lg:h-18">
        <Link
          href="/"
          className="flex min-h-11 min-w-0 items-center gap-2 rounded-xl focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none sm:gap-3"
        >
          <LogoMark className="size-8 shrink-0 sm:size-9 lg:size-10" />
          <span className="flex min-w-0 flex-col leading-tight whitespace-nowrap">
            <span lang="hi" className="font-devanagari text-base font-bold text-forest sm:text-lg">फल स्वास्थ्य साथी</span>
            <span className="hidden text-xs font-medium tracking-wide text-muted min-[400px]:block">{t.nav.brandSub}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ href, key }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-leaf/30 focus-visible:outline-none",
                  active ? "text-forest" : "text-muted hover:text-forest",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-forest-soft"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {t.nav[key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LanguageToggle collapse />
          <Button asChild size="sm" className="hidden h-11 sm:inline-flex lg:h-9">
            <Link href="/diagnosis">
              <ScanLine /> {t.nav.scan}
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-mr-2 lg:hidden" aria-label={t.nav.menu}>
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent closeLabel={t.nav.close} aria-describedby={undefined}>
              <SheetTitle className="sr-only">{t.nav.menu}</SheetTitle>
              <SheetDescription className="sr-only">{t.meta.description}</SheetDescription>
              <div className="flex items-center gap-3 px-6 pt-6">
                <LogoMark className="size-9" />
                <span lang="hi" className="font-devanagari text-lg font-bold text-forest">फल स्वास्थ्य साथी</span>
              </div>
              <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1 px-4">
                {NAV_LINKS.map(({ href, key }, i) => {
                  const active = isActive(pathname, href);
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.08 + i * 0.05, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <Link
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-4 text-xl font-semibold transition-colors",
                          active ? "bg-forest-soft text-forest" : "text-ink hover:bg-white",
                        )}
                      >
                        {t.nav[key]}
                        {active && <span className="size-2 rounded-full bg-leaf" aria-hidden />}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              <div className="mt-auto space-y-4 p-6">
                <Button asChild size="lg" className="w-full">
                  <Link href="/diagnosis" onClick={() => setOpen(false)}>
                    <ScanLine /> {t.nav.scan}
                  </Link>
                </Button>
                <div className="flex items-center justify-between rounded-2xl bg-white p-3">
                  <span className="text-sm font-semibold text-muted">{t.nav.language}</span>
                  <LanguageToggle layoutId="lang-pill-mobile" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
