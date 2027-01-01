import { ar } from "./ar";
import { en } from "./en";
import type { Locale } from "./locales";
import type { Content } from "./types";

const CONTENT: Record<Locale, Content> = { en, ar };

export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}
