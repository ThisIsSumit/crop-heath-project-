"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { LANG_COOKIE, LANG_STORAGE_KEY, isLang, type Lang } from "./config";
import { en, type Dictionary } from "./en";
import { hi } from "./hi";

const dictionaries: Record<Lang, Dictionary> = { en, hi };

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Interface strings for the active language. */
  t: Dictionary;
  /** Picks the English or Hindi value of a database field. */
  l: (english: string, hindi: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function persist(lang: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Private mode or storage disabled: the cookie still carries the choice.
  }
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.lang = lang;
}

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  // localStorage is the source of truth; restore it if the cookie was cleared.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (isLang(stored) && stored !== initialLang) {
      setLangState(stored);
      persist(stored);
    } else {
      persist(initialLang);
    }
  }, [initialLang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    persist(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      l: (english, hindi) => (lang === "hi" ? hindi || english : english),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
