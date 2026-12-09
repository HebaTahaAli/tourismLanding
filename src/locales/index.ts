export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

export const isLocale = (locale: string): locale is Locale => {
  return locales.includes(locale as Locale);
};