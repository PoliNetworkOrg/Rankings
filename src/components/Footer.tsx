import { Link as RouterLink } from "@tanstack/react-router"
import type { HTMLAttributes } from "react"
import { useLocale, useTranslations } from "use-intl"
import { polinetworkUrl } from "@/i18n/config"
import { LINKS } from "@/utils/constants"
import { cn } from "@/utils/ui"
import { LanguageList } from "./language/language-switch"

export default function Footer() {
  const t = useTranslations("footer")
  const locale = useLocale()
  return (
    <footer className="w-full border-slate-800/20 border-t dark:border-slate-300/30">
      <div
        id="footer-container"
        className="mx-auto flex max-w-7xl items-start justify-between gap-8 p-4 max-md:flex-col max-md:gap-4"
      >
        <FooterColumn className="max-md:order-2">
          <p>
            {t.rich("madeBy", {
              link: (chunks) => (
                <ExternalLink
                  href={polinetworkUrl(LINKS.polinetworkPages.home, locale)}
                >
                  {chunks}
                </ExternalLink>
              ),
            })}
          </p>
          <p className="text-slate-400 text-xs">
            {t.rich("disclaimer", {
              br: () => <br />,
              polimi: (chunks) => (
                <ExternalLink
                  href={
                    locale === "it"
                      ? "https://www.polimi.it"
                      : "https://www.polimi.it/en"
                  }
                >
                  {chunks}
                </ExternalLink>
              ),
            })}
          </p>
        </FooterColumn>

        <FooterColumn className="shrink-0 items-end gap-4 max-md:items-center">
          <nav aria-label={t("nav.label")}>
            <ul className="flex justify-end gap-8 max-md:justify-center">
              <Link to="/about">{t("nav.about")}</Link>
              <Link to="/source">{t("nav.source")}</Link>
              <Link to="/privacy">{t("nav.privacy")}</Link>
            </ul>
          </nav>
          <LanguageList className="text-sm" />
        </FooterColumn>
      </div>
    </footer>
  )
}

function FooterColumn({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-2 max-md:w-full", className)}
      {...props}
    />
  )
}

function Link(
  props: Parameters<typeof RouterLink>[0] & { children: React.ReactNode }
) {
  return (
    <li className="flex justify-center">
      <RouterLink
        {...props}
        className="text-black underline underline-offset-2 dark:text-white"
      />
    </li>
  )
}

function ExternalLink({
  className = "",
  target = "_blank",
  rel = "noreferrer noopener",
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      target={target}
      rel={rel}
      className={cn(
        `text-black underline underline-offset-2 dark:text-inherit`,
        className
      )}
    >
      {children}
    </a>
  )
}
