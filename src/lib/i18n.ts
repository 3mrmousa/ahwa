import { ar } from "@/content/ar";
import { en } from "@/content/en";
import type { Dict, Locale } from "@/content/types";

export const dictionaries: Record<Locale, Dict> = { ar, en };
export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function dirOf(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Arabic prices read better with Western digits, so both use the same formatter. */
export function money(amount: number, locale: Locale) {
  const n = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    maximumFractionDigits: 0,
    useGrouping: false,
  }).format(amount);
  return locale === "ar" ? `${n} ج.م` : `EGP ${n}`;
}
