// One family draws both scripts, so English and Arabic share the same weight and rhythm.
import "@fontsource-variable/readex-pro";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { DIRECTIONS, isLocale, LOCALES } from "@/content/locales";
import { SITE_URL } from "@/lib/site";
import { APPLY_SAVED_THEME } from "@/lib/theme";
import "./globals.css";

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#111a22" },
  ],
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { meta } = getContent(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      locale: lang,
      title: meta.title,
      description: meta.description,
      images: [{ url: `/social-${lang}.png`, width: 1200, height: 630, alt: meta.title }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // The script below may add data-theme before React starts, so that difference is expected.
    <html lang={lang} dir={DIRECTIONS[lang]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_THEME }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
