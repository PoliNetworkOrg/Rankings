import { LOCAL_STORAGE } from "@/utils/constants"
import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from "./config"

/**
 * Remembers the language the visitor chose. Kept in the browser's storage, not in a cookie (the site uses none), and
 * read only to decide whether to suggest the other language: the URL alone decides the language of a page.
 */
export function savePreferredLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCAL_STORAGE.locale, locale)
  } catch {
    // Storage can be blocked: the choice is then simply not remembered
  }
}

/** The language the visitor chose last, if they ever did */
export function savedLocale(): Locale | undefined {
  try {
    const value = localStorage.getItem(LOCAL_STORAGE.locale)
    return isLocale(value) ? value : undefined
  } catch {
    return undefined
  }
}

/**
 * The site's language closest to the browser's: the first of the visitor's languages the site has. A browser that
 * lists none of them (German, Chinese…) reads the English site more easily than the Italian one.
 */
export function browserLocale(): Locale {
  // Some privacy-minded browsers list no languages at all
  const tags = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]
  for (const tag of tags) {
    const base = tag.toLowerCase().split("-")[0]
    if (isLocale(base)) return base
  }
  return LOCALES.find((locale) => locale !== DEFAULT_LOCALE) ?? DEFAULT_LOCALE
}
