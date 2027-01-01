export const LOCALES = ["en", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

export const DIRECTIONS: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };

export function isLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale === value);
}
