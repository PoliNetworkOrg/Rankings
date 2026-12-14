import { useLocation, useRouter } from "@tanstack/react-router"
import type { MouseEvent } from "react"
import { type Locale, localizePath } from "@/i18n/config"
import { savePreferredLocale } from "@/i18n/preference"

/**
 * A link to the page on screen in `locale`: its `href` (`#/en/about`, so it can also be opened in a new tab) and the
 * click that remembers the choice and moves there without reloading.
 */
export function useLanguageLink(locale: Locale) {
  const router = useRouter()
  const { pathname, searchStr } = useLocation()
  const path = `${localizePath(pathname, locale)}${searchStr}`

  return {
    href: `#${path}`,
    onClick(event: MouseEvent<HTMLAnchorElement>) {
      savePreferredLocale(locale)
      // A modified click opens the other language in a new tab or window, as any link does
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button)
        return
      event.preventDefault()
      router.history.push(path)
    },
  }
}
