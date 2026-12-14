import type { Table } from "@tanstack/react-table"
import { useState } from "react"
import { LuCircleX } from "react-icons/lu"
import { MdDownload } from "react-icons/md"
import { useTranslations } from "use-intl"
import { Removable } from "@/components/custom-ui/Removable"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useStudentId } from "@/hooks/use-student-id"
import { sha256 } from "@/utils/strings/crypto"
import type { StudentTableRow } from "@/utils/types/data/ranking"
import { enrollAllowedOpts, OFA_COLUMN_PREFIX } from "./columns"
import { FilterBtn } from "./FilterBtn"

type Props = {
  has: Record<keyof StudentTableRow, boolean>
  table: Table<StudentTableRow>
  onCsvClick: () => void
}

export function Toolbar({ has, onCsvClick, table }: Props) {
  "use no memo"
  // react-compiler is not compatible at the moment, it causes UI to not rerender
  // when table/filter state changes
  const t = useTranslations("ranking")
  const enrollOptions = enrollAllowedOpts(t)
  const idCol = table.getColumn("id")
  const canEnrollCol = table.getColumn("canEnroll")
  const ofaCols = table
    .getAllLeafColumns()
    .filter((c) => c.id.startsWith(OFA_COLUMN_PREFIX))

  const [savedId] = useStudentId()
  const [matricolaFilter, setMatricolaFilter] = useState<string>("")
  const [matricolaFilterSubmitted, setMatricolaFilterSubmitted] =
    useState<boolean>(false)

  function reset() {
    setMatricolaFilter("")
    idCol?.setFilterValue(undefined)
    setMatricolaFilterSubmitted(false)
  }

  async function submit(matricola: string) {
    if (matricola.length === 0) {
      reset()
      return
    }

    const hash = await sha256(matricola)
    idCol?.setFilterValue(hash)
    setMatricolaFilterSubmitted(true)
  }

  return (
    <div className="flex w-full flex-wrap items-start justify-start gap-6 max-2xs:flex-col">
      {has.id && idCol && (
        <div className="flex flex-row items-center gap-x-4 gap-y-1">
          <p className="self-center text-sm">{t("studentId.label")}</p>
          {matricolaFilterSubmitted &&
          table.getFilteredRowModel().rows.length !== 0 ? (
            <Removable onRemove={reset} className="justify-between">
              {matricolaFilter}
            </Removable>
          ) : (
            <>
              <form
                className="relative w-full"
                onSubmit={async (e) => {
                  e.preventDefault()
                  await submit(matricolaFilter)
                }}
              >
                <Input
                  className={
                    matricolaFilterSubmitted
                      ? "border-red-600 dark:border-red-800"
                      : ""
                  }
                  placeholder="AX1234"
                  value={matricolaFilter}
                  onChange={(e) => {
                    setMatricolaFilterSubmitted(false)
                    setMatricolaFilter(e.target.value)
                  }}
                />
                {matricolaFilter.length > 0 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute top-1 right-1 h-7 w-7 text-gray-500 hover:bg-transparent hover:text-gray-900 dark:text-gray-400 dark:hover:bg-transparent dark:hover:text-gray-100"
                    onClick={reset}
                  >
                    <LuCircleX className="h-5 w-5" />
                    <span className="sr-only">{t("studentId.clear")}</span>
                  </Button>
                )}
              </form>
              {savedId && (
                <Button
                  aria-label={t("studentId.recent")}
                  variant="outline"
                  className="whitespace-nowrap text-center"
                  onClick={async () => {
                    await submit(savedId)
                    setMatricolaFilter(savedId)
                  }}
                >
                  📋 {savedId}
                </Button>
              )}
            </>
          )}
        </div>
      )}
      <div className="flex flex-wrap justify-start gap-4">
        {has.canEnroll && canEnrollCol && (
          <FilterBtn
            column={canEnrollCol}
            title={t("filter.enrollable")}
            options={enrollOptions}
          />
        )}
        {has.ofa &&
          ofaCols.map((col) => (
            <FilterBtn
              key={col.id}
              column={col}
              title={t("filter.ofa", {
                name: col.id.slice(OFA_COLUMN_PREFIX.length),
              })}
              options={enrollOptions}
            />
          ))}
      </div>
      <div className="flex flex-1 justify-end">
        <Button
          variant="outline"
          className="whitespace-nowrap"
          onClick={onCsvClick}
        >
          <MdDownload size={20} />
          <span className="max-sm:sr-only">{t("csv.download")}</span>
        </Button>
      </div>
    </div>
  )
}
