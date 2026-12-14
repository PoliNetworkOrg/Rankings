import { createFileRoute } from "@tanstack/react-router"
import { FaTelegram } from "react-icons/fa"
import { useLocale, useTranslations } from "use-intl"
import Page from "@/components/custom-ui/Page"
import { polinetworkUrl } from "@/i18n/config"
import { CREDITS, LINKS } from "@/utils/constants"

export const Route = createFileRoute("/about")({
  component: RouteComponent,
})

function RouteComponent() {
  const t = useTranslations("about")
  const locale = useLocale()
  return (
    <Page className="items-center">
      <div className="flex flex-col gap-8 p-8 text-justify">
        <h2 className="text-center font-bold text-lg">{t("title")}</h2>
        <div className="space-y-1">
          <p>{t("intro")}</p>
          <p>{t("design")}</p>
        </div>

        <div className="space-y-2">
          <h3>{t("credits")}</h3>
          <ul className="flex list-disc flex-col gap-1 py-1 pl-4">
            {CREDITS.map((credit) => (
              <li key={credit.name}>
                <p className="flex items-center justify-start">
                  {credit.name}
                  {credit.role && (
                    <span className="font-light text-slate-700 dark:text-slate-400">
                      &nbsp;{credit.role}
                    </span>
                  )}
                  {credit.tgLink && (
                    <>
                      &nbsp;
                      <a
                        target="_blank"
                        rel="noreferrer noopener"
                        href={credit.tgLink}
                        className="inline-block"
                      >
                        <FaTelegram size={16} />
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-slate-700 text-xs italic dark:text-slate-400">
            {t("contentNote")}
          </p>
        </div>

        <div className="space-y-1">
          <p>
            {t.rich("issues", {
              link: (chunks) => (
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href={LINKS.issuesUrl}
                >
                  {chunks}
                </a>
              ),
            })}
          </p>

          <p>
            {t.rich("contribute", {
              link: (chunks) => (
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href={polinetworkUrl(LINKS.polinetworkPages.contacts, locale)}
                >
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>

        <div className="flex items-center justify-between max-sm:flex-col max-sm:items-start">
          <p className="text-slate-800 dark:text-slate-300">
            {t("version", { version: APP_VERSION })}
          </p>
          <p>
            {t.rich("madeWithLove", {
              link: (chunks) => (
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href={polinetworkUrl(LINKS.polinetworkPages.home, locale)}
                >
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>
      </div>
    </Page>
  )
}
