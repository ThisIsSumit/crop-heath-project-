import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/shared/motion-provider";
import { LANG_COOKIE, DEFAULT_LANG, isLang } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/en";
import { LanguageProvider } from "@/lib/i18n/provider";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: en.meta.title, template: "%s · Phal Swasthya Saathi" },
  description: en.meta.description,
  applicationName: "Phal Swasthya Saathi",
  openGraph: {
    type: "website",
    siteName: "Phal Swasthya Saathi · फल स्वास्थ्य साथी",
    title: en.meta.title,
    description: en.meta.description,
    images: [{ url: "/images/site/hero-orchard.jpg", width: 1600, height: 1600, alt: en.hero.imageAlt }],
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
  },
  twitter: { card: "summary_large_image", title: en.meta.title, description: en.meta.description },
};

export const viewport: Viewport = {
  themeColor: "#174D35",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieLang = (await cookies()).get(LANG_COOKIE)?.value;
  const lang = isLang(cookieLang) ? cookieLang : DEFAULT_LANG;

  return (
    <html
      lang={lang}
      className={`${manrope.variable} ${devanagari.variable}`}
      data-scroll-behavior="smooth"
      // Browser extensions (grammar, translation tools) add attributes to <html> and <body> before React loads.
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <LanguageProvider initialLang={lang}>
          <MotionProvider>
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
