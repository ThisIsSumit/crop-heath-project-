export const LANGUAGES = ["en", "hi"] as const;
export type Lang = (typeof LANGUAGES)[number];
export const DEFAULT_LANG: Lang = "en";

/** localStorage key (the user's saved preference). */
export const LANG_STORAGE_KEY = "pss-lang";
/** Mirror cookie so the server renders the right language on first paint. */
export const LANG_COOKIE = "pss_lang";

export const isLang = (value: unknown): value is Lang => value === "en" || value === "hi";
