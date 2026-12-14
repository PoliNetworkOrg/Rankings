import { LuGlobe } from "react-icons/lu"
import { useLocale, useTranslations } from "use-intl"
import { LOCALE_NAMES, LOCALES, type Locale } from "@/i18n/config"
import { cn } from "@/utils/ui"
import { IN_OWN_LANGUAGE } from "./constants"
import { useLanguageLink } from "./use-language-link"

/** Its label is in the language it leads to, marked with `lang` so screen readers pronounce it right */
function LanguageLink({
  locale,
  className,
  children,
}: {
  locale: Locale
  className?: string
  children: React.ReactNode
}) {
  const link = useLanguageLink(locale)
  return (
    <a
      href={link.href}
      onClick={link.onClick}
      hrefLang={locale}
      lang={locale}
      className={className}
    >
      {children}
    </a>
  )
}

/** For the header: a globe and the code of the other language (`EN` on Italian pages) */
export function LanguageToggle({ className }: { className?: string }) {
  const current = useLocale()
  const other = LOCALES.find((locale) => locale !== current) ?? current
  return (
    <LanguageLink
      locale={other}
      className={cn(
        "flex h-9 items-center gap-1.5 rounded-md px-2 font-medium text-black text-sm hover:bg-slate-100 hover:no-underline dark:text-white dark:hover:bg-slate-800",
        className
      )}
    >
      <LuGlobe size={18} aria-hidden />
      <span aria-hidden>{IN_OWN_LANGUAGE[other].short}</span>
      <span className="sr-only">{IN_OWN_LANGUAGE[other].readIn}</span>
    </LanguageLink>
  )
}

/** For the footer: every language by name, with the current one marked */
export function LanguageList({ className }: { className?: string }) {
  const t = useTranslations("language")
  const current = useLocale()
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <LuGlobe size={16} aria-hidden className="shrink-0" />
      <ul aria-label={t("label")} className="flex items-center gap-1">
        {LOCALES.map((locale, index) => (
          <li key={locale} className="flex items-center gap-1">
            {index > 0 && (
              <span aria-hidden className="text-slate-400">
                |
              </span>
            )}
            {locale === current ? (
              <span aria-current="true" lang={locale} className="font-medium">
                {LOCALE_NAMES[locale]}
              </span>
            ) : (
              <LanguageLink
                locale={locale}
                className="text-black underline underline-offset-2 dark:text-white"
              >
                {LOCALE_NAMES[locale]}
              </LanguageLink>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
