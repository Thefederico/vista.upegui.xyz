import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLang, ui, type Lang } from "./ui";

/** Reads the first path segment and falls back to the default locale. */
export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split("/");
  return segment && segment in ui ? (segment as Lang) : defaultLang;
}

/** The copy for a locale. */
export function useTranslations(lang: Lang) {
  return ui[lang];
}

/**
 * The same page in another locale. Drops any existing locale prefix first, so
 * `/es/precios` -> `/precios` when switching back to English.
 */
export function pathForLocale(lang: Lang, pathname: string): string {
  const rest = pathname
    .replace(/^\/(en|es)(?=\/|$)/, "")
    .replace(/^\/+/, "");
  return getRelativeLocaleUrl(lang, rest);
}
