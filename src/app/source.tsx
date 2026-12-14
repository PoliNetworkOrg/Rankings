import { createFileRoute } from "@tanstack/react-router"

import type { IconType } from "react-icons"
import { LuDatabase, LuGlobe, LuSettings } from "react-icons/lu"
import { useTranslations } from "use-intl"
import Page from "@/components/custom-ui/Page"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { LINKS } from "@/utils/constants"

type Source = {
  /** Its name and description in the messages, under `source.repos` */
  key: "web" | "script" | "data"
  link: string
  icon?: IconType
}

const sources: Source[] = [
  { key: "web", link: LINKS.githubSource.web, icon: LuGlobe },
  { key: "script", link: LINKS.githubSource.script, icon: LuSettings },
  { key: "data", link: LINKS.githubSource.dati, icon: LuDatabase },
]

export const Route = createFileRoute("/source")({
  component: RouteComponent,
})

function RouteComponent() {
  const t = useTranslations("source")
  return (
    <Page className="items-center">
      <div className="flex flex-col gap-8 p-8 text-justify">
        <h2 className="text-center font-bold text-lg">{t("title")}</h2>
        <div>
          <p>{t("intro")}</p>
          <div className="my-4 rounded-md border border-slate-300 **:border-slate-300 dark:border-slate-700 **:dark:border-slate-700">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("columns.repo")}</TableHead>
                  <TableHead>{t("columns.description")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sources.map((source) => (
                  <TableRow key={source.key}>
                    <TableCell className="pr-4">
                      <a
                        target="_blank"
                        rel="noreferrer noopener"
                        href={source.link}
                        className="flex items-center text-sm"
                      >
                        {source.icon && (
                          <source.icon className="mr-1" size={16} />
                        )}
                        {t(`repos.${source.key}.name`)}
                      </a>
                    </TableCell>
                    <TableCell>
                      {t(`repos.${source.key}.description`)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </Page>
  )
}
