import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { LuArrowLeftRight } from "react-icons/lu"
import { useTranslations } from "use-intl"
import { RankingSelector } from "@/components/Homepage/RankingSelector"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useQueries } from "@/hooks/use-queries"
import type { PhaseLink } from "@/utils/types/data/phase"
import type { RankingSearch } from "@/utils/types/data/ranking"
import type { School } from "@/utils/types/data/school"

type Props = {
  school: School
  year: number
  /** course/location selection, carried over to the other ranking */
  search: RankingSearch
}

export function RankingSwitcher({ school, year, search }: Props) {
  const t = useTranslations("ranking")
  const queries = useQueries()
  const { data } = useQuery(queries.index)
  const [open, setOpen] = useState(false)

  const phases: PhaseLink[] = (data?.[school]?.[year] ?? []).map((entry) => ({
    ...entry.phase,
    id: entry.id,
  }))

  if (phases.length < 2) return null

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="h-9 gap-2 whitespace-nowrap">
          <LuArrowLeftRight size={16} />
          {t("switch")}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="max-h-[70vh] w-[min(44rem,calc(100vw-2rem))] overflow-y-auto"
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest("a"))
            setOpen(false)
        }}
      >
        <RankingSelector
          phases={phases}
          school={school}
          year={year}
          search={search}
          compact
        />
      </PopoverContent>
    </Popover>
  )
}
