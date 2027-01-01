import type { MetadataRoute } from "next";
import { LOCALES } from "@/content/locales";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((locale) => [locale, `${SITE_URL}/${locale}`]));
  return LOCALES.map((locale) => ({ url: `${SITE_URL}/${locale}`, alternates: { languages } }));
}
