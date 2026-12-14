import { useQuery } from "@tanstack/react-query"
import {
  createFileRoute,
  ErrorComponent,
  redirect,
} from "@tanstack/react-router"
import { useContext, useMemo } from "react"
import { useTranslations } from "use-intl"
import { queryClient } from "@/app/__root"
import Alert from "@/components/custom-ui/Alert"
import Page from "@/components/custom-ui/Page.tsx"
import Spinner from "@/components/custom-ui/Spinner"
import PathBreadcrumb from "@/components/PathBreadcrumb.tsx"
import MobileContext from "@/contexts/MobileContext"
import { useErrorMessage } from "@/hooks/use-error-message"
import { useQueries } from "@/hooks/use-queries"
import { useSettingsStore } from "@/stores/settings-store"
import CustomMap from "@/utils/CustomMap"
import { NotFoundError } from "@/utils/errors.ts"
import { getActiveQueries } from "@/utils/queries"
import type {
  NewRanking,
  NewStudentResultCourse,
  RankingSearch,
  StudentTableRow,
} from "@/utils/types/data/ranking"
import { isSchool } from "@/utils/types/data/school"
import { CourseCombobox } from "./-course-combobox"
import LocationsSelect from "./-location-select"
import { RankingSwitcher } from "./-ranking-switcher"
import Table from "./-Table"

function getBestCourse(
  courses: NewStudentResultCourse[]
): NewStudentResultCourse | null {
  if (courses.length === 0) return null
  const sortByPos = courses.sort((a, b) => {
    return a.position - b.position
  })

  if (courses.every((a) => a.canEnroll) || courses.every((a) => !a.canEnroll))
    return sortByPos[0]

  return sortByPos.filter((a) => a.canEnroll)[0]
}

function filterByCourse(
  ranking: NewRanking,
  courseTitle: string | null,
  courseLocation: string | null
): StudentTableRow[] {
  if (!courseTitle)
    return ranking.rows.map<StudentTableRow>((r) => {
      const bestCourse = getBestCourse(r.courses)
      return { ...r, course: bestCourse }
    })

  return ranking.rows
    .map<StudentTableRow>((r) => {
      const course =
        r.courses.find(
          (c) =>
            c.title.toLowerCase() === courseTitle.toLowerCase() &&
            (courseLocation
              ? c.location.toLowerCase() === courseLocation.toLowerCase()
              : c.location === "")
        ) ?? null
      return { ...r, course }
    })
    .filter(
      (
        r
      ): r is StudentTableRow & {
        course: NonNullable<StudentTableRow["course"]>
      } => r.course !== null
    )
    .sort((a, b) => a.course.position - b.course.position)
}

function resolveLocation(
  locations: string[],
  location: string | undefined
): string | null {
  if (locations.length === 0) return null
  const found = location
    ? locations.find((l) => l === location.toLowerCase())
    : undefined
  return found ?? locations[0]
}

function getCoursesMap(
  courses: NewRanking["courses"]
): CustomMap<string, string[]> {
  const map: CustomMap<string, string[]> = new CustomMap()
  for (const [course, locations] of Object.entries(courses)) {
    map.set(
      course.toLowerCase(),
      locations.map((l) => l.toLowerCase())
    )
  }

  return map
}

function getCsvFilename(
  ranking: NewRanking,
  course: string | null,
  location: string | null
): string {
  const { phase } = ranking
  // language and extra-UE distinguish rankings sharing the same phase name
  return [
    ranking.school,
    ranking.year,
    phase.stripped,
    phase.language,
    phase.isExtraEu ? "extra-ue" : null,
    course,
    location,
  ]
    .filter((part) => part !== null && part !== "")
    .join("_")
    .replace(/[^\p{L}\p{N}_]+/gu, "-")
    .toLowerCase()
}

export const Route = createFileRoute("/_home/$school/$year/$id/")({
  params: {
    parse: ({ school, year, id }) => {
      if (!isSchool(school)) throw redirect({ to: "/" })

      const yearInt = parseInt(year, 10)
      if (Number.isNaN(yearInt))
        throw redirect({ to: "/$school", params: { school } })

      return { school, year: yearInt, id }
    },
  },
  validateSearch: (search: Record<string, unknown>): RankingSearch => ({
    course:
      typeof search.course === "string" && search.course
        ? search.course
        : undefined,
    location:
      typeof search.location === "string" && search.location
        ? search.location
        : undefined,
  }),
  loader: ({ params }) => {
    const state = useSettingsStore.getState()
    const queries = getActiveQueries(state)
    queryClient.prefetchQuery(queries.ranking(params.id))
  },
  errorComponent: RankingError,
  component: RouteComponent,
})

function RankingError({ error }: { error: Error }) {
  const t = useTranslations("common.errors")
  if (error instanceof NotFoundError) return <p>{t("notFound")}</p>

  return <ErrorComponent error={error} />
}

function RouteComponent() {
  const params = Route.useParams()
  const errorMessage = useErrorMessage()
  const queries = useQueries()
  const {
    data: ranking,
    isPending,
    error,
  } = useQuery(queries.ranking(params.id))

  if (isPending) return <Spinner />
  if (error)
    return (
      <Page>
        <Alert level="error">{errorMessage(error)}</Alert>
      </Page>
    )
  // key resets course/location/table state when switching ranking
  return <Component key={ranking.id} ranking={ranking} />
}

function Component({ ranking }: { ranking: NewRanking }) {
  const { isMobile } = useContext(MobileContext)

  const search = Route.useSearch()
  const navigate = Route.useNavigate()

  // course/location live in the URL so they are kept when switching ranking;
  // values not available in this ranking are ignored
  const courses = getCoursesMap(ranking.courses)
  const searchCourse = search.course?.toLowerCase()
  const selectedCourse =
    searchCourse && courses.has(searchCourse) ? searchCourse : null
  const courseLocations = selectedCourse ? courses.get(selectedCourse) : null
  const selectedLocation = courseLocations
    ? resolveLocation(courseLocations, search.location)
    : null

  function updateSearch(course: string | null, location: string | null): void {
    navigate({
      search: {
        course: course ?? undefined,
        location: location ?? undefined,
      },
      replace: true,
      resetScroll: false,
    })
  }

  function handleCourseChange(value: string | null): void {
    if (!value) {
      updateSearch(null, null)
      return
    }
    // keep the current location if the new course has it too
    const locations = courses.get(value) ?? []
    updateSearch(
      value,
      resolveLocation(locations, selectedLocation ?? undefined)
    )
  }

  function handleLocationChange(value: string): void {
    updateSearch(selectedCourse, value)
  }

  const table: StudentTableRow[] = useMemo(() => {
    return filterByCourse(ranking, selectedCourse, selectedLocation)
  }, [ranking, selectedCourse, selectedLocation])

  return (
    <Page
      className={`flex items-center gap-4 px-0 ${
        isMobile ? "flex-col overflow-y-auto overflow-x-hidden" : ""
      }`}
      fullWidth
    >
      <div
        className={`flex w-full max-w-7xl flex-col gap-4 px-4 ${
          isMobile ? "flex-col overflow-y-auto overflow-x-hidden" : ""
        }`}
      >
        <div className="flex w-full items-center gap-4 max-sm:flex-col max-sm:items-start">
          <div className="flex-1">
            <PathBreadcrumb />
          </div>
          <RankingSwitcher
            school={ranking.school}
            year={ranking.year}
            search={search}
          />
        </div>
        <div className="flex w-full gap-4 max-sm:flex-col sm:items-center">
          <div className="flex flex-1 gap-8 max-md:flex-col max-md:gap-4">
            <CourseCombobox
              options={courses.keysArr()}
              value={selectedCourse}
              onChange={handleCourseChange}
            />
            {courseLocations && selectedLocation && (
              <LocationsSelect
                value={selectedLocation}
                locations={courseLocations}
                onChange={handleLocationChange}
              />
            )}
          </div>
        </div>
      </div>

      <Table
        school={ranking.school}
        table={table}
        csvFilename={getCsvFilename(ranking, selectedCourse, selectedLocation)}
      />
    </Page>
  )
}
