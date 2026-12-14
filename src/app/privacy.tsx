import { createFileRoute } from "@tanstack/react-router"
import { useLocale, useTranslations } from "use-intl"
import Page from "@/components/custom-ui/Page"
import { polinetworkUrl } from "@/i18n/config"
import { LINKS } from "@/utils/constants"

export const Route = createFileRoute("/privacy")({
  component: RouteComponent,
})

function RouteComponent() {
  const t = useTranslations("privacy")
  const locale = useLocale()
  const pages = LINKS.polinetworkPages
  return (
    <Page className="items-center">
      <div className="flex flex-col gap-8 p-8 text-justify">
        <h2 className="text-center font-bold text-lg">{t("title")}</h2>
        <div>
          <p>
            {t.rich("value", {
              b: (chunks) => <b>{chunks}</b>,
              link: (chunks) => (
                <a href={polinetworkUrl(pages.home, locale)}>{chunks}</a>
              ),
            })}
          </p>
          <p className="mt-4">{t("noCookies")}</p>
        </div>
        <hr className="my-4 opacity-20" />
        <div>
          <p>
            {t.rich("policies", {
              link: (chunks) => (
                <a href={polinetworkUrl(pages.privacy, locale)}>{chunks}</a>
              ),
            })}
          </p>
          <p className="mt-4">
            {t.rich("questions", {
              link: (chunks) => (
                <a href={polinetworkUrl(pages.contacts, locale)}>{chunks}</a>
              ),
            })}
          </p>
        </div>
      </div>
    </Page>
  )
}
