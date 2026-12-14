import { useQuery } from "@tanstack/react-query"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { useTranslations } from "use-intl"
import Page from "@/components/custom-ui/Page"
import { RankingSelector } from "@/components/Homepage/RankingSelector"
import PathBreadcrumb from "@/components/PathBreadcrumb"
import { useQueries } from "@/hooks/use-queries"
import { useSchoolName } from "@/hooks/use-school-name"
import type { PhaseLink } from "@/utils/types/data/phase"
import { isSchool } from "@/utils/types/data/school"

export const Route = createFileRoute("/_home/$school/$year/")({
  component: RouteComponent,
  params: {
    parse: ({ school, year }) => {
      if (!isSchool(school)) throw redirect({ to: "/" })

      const yearInt = parseInt(year, 10)
      if (Number.isNaN(yearInt))
        throw redirect({ to: "/$school", params: { school } })

      return { school, year: yearInt }
    },
  },
})

function RouteComponent() {
  const { school, year } = Route.useParams()
  const t = useTranslations("year")
  const schoolName = useSchoolName()
  const queries = useQueries()
  const { data, isPending } = useQuery(queries.index)

  if (!data || isPending) return null

  const yearData = data[school]?.[year] ?? []
  const phases: PhaseLink[] = yearData.map((entry) => ({
    ...entry.phase,
    id: entry.id,
  }))

  return (
    <Page>
      <PathBreadcrumb />
      <div className="w-full space-y-6">
        <div className="space-y-1">
          <h2 className="font-semibold text-3xl text-slate-900 dark:text-slate-100">
            {t("title")}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            {t.rich("subtitle", {
              school: (chunks) => <span className="font-medium">{chunks}</span>,
              schoolName: schoolName(school),
              year: String(year),
            })}
          </p>
        </div>

        <RankingSelector phases={phases} school={school} year={year} />
      </div>
    </Page>
  )
}
