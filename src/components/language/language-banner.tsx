import { useEffect, useState } from "react"
import { useLocale } from "use-intl"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/i18n/config"
import {
  browserLocale,
  savedLocale,
  savePreferredLocale,
} from "@/i18n/preference"
import { IN_OWN_LANGUAGE } from "./constants"
import { useLanguageLink } from "./use-language-link"

/**
 * Suggests the other language when the visitor prefers it: the one they chose before or, if they never chose, their
 * browser's. It never switches by itself, so a shared link always opens in the language it was shared in. Staying in
 * the page's language is a choice too: the banner doesn't come back.
 */
export function LanguageBanner() {
  const current = useLocale()
  const [suggested, setSuggested] = useState<Locale | null>(null)

  useEffect(() => {
    const preferred = savedLocale() ?? browserLocale()
    setSuggested(preferred === current ? null : preferred)
  }, [current])

  if (!suggested) return null
  return (
    <Suggestion
      locale={suggested}
      onStay={() => {
        savePreferredLocale(current)
        setSuggested(null)
      }}
    />
  )
}

function Suggestion({
  locale,
  onStay,
}: {
  locale: Locale
  onStay: () => void
}) {
  const link = useLanguageLink(locale)
  const copy = IN_OWN_LANGUAGE[locale]
  return (
    <aside
      lang={locale}
      aria-label={copy.banner}
      className="fixed inset-x-4 bottom-4 z-30 mx-auto flex w-fit max-w-[calc(100%-2rem)] flex-col items-center gap-3 rounded-xl border border-slate-300 bg-white/95 px-5 py-4 shadow-lg backdrop-blur sm:right-4 sm:left-auto sm:mx-0 sm:flex-row sm:gap-5 dark:border-slate-700 dark:bg-slate-900/95"
    >
      <p className="text-center text-sm sm:text-left">{copy.banner}</p>
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild size="sm">
          <a
            href={link.href}
            onClick={link.onClick}
            hrefLang={locale}
            className="hover:no-underline"
          >
            {copy.switch}
          </a>
        </Button>
        <Button variant="ghost" size="sm" onClick={onStay}>
          {copy.stay}
        </Button>
      </div>
    </aside>
  )
}
