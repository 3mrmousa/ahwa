"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries, defaultLocale, dirOf, isLocale } from "@/lib/i18n";
import type { Dict, Locale } from "@/content/types";

type LocaleContextValue = {
  locale: Locale;
  dict: Dict;
  dir: "rtl" | "ltr";
  toggle: () => void;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = "ahwa-locale";

/**
 * Holds the current language. The server renders Arabic; if the visitor chose
 * English last time we swap it in after mount, then keep <html lang/dir> in
 * sync so the whole layout flips to RTL or LTR.
 */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && isLocale(saved)) setLocaleState(saved);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dirOf(locale);
    document.title = dictionaries[locale].meta.title;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggle = useCallback(() => setLocaleState((prev) => (prev === "ar" ? "en" : "ar")), []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, dict: dictionaries[locale], dir: dirOf(locale), toggle, setLocale }),
    [locale, toggle, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}
