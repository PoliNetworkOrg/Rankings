import { LINKS } from "@/utils/constants"

/** The languages of the site. Italian is the default: its pages have no prefix (`/#/about`), English ones `/en` (`/#/en/about`). */
export const LOCALES = ["it", "en"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "it"

/** Each language named in itself, as the switcher shows it */
export const LOCALE_NAMES: Record<Locale, string> = {
  it: "Italiano",
  en: "English",
}

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale)
}

/**
 * The language of a public path and the path the routes know it by: `/en/about` is the English `/about`, `/about` the
 * Italian one. `/en` alone is the English home page.
 */
export function splitLocalePath(pathname: string): {
  locale: Locale
  pathname: string
} {
  const [, first, ...rest] = pathname.split("/")
  if (first && first !== DEFAULT_LOCALE && isLocale(first))
    return { locale: first, pathname: `/${rest.join("/")}` }
  return { locale: DEFAULT_LOCALE, pathname }
}

/** The public path of a route's path in `locale`: `/about` is `/en/about` in English, `/` is `/en` */
export function localizePath(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return pathname
  return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`
}

/** A page of polinetwork.org in `locale`: the site uses the same `/en` prefix for its English pages */
export function polinetworkUrl(pathname: string, locale: Locale): string {
  return new URL(localizePath(pathname, locale), LINKS.polinetworkMain).href
}
