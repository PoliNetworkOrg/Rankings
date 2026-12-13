import type { ColumnDef, Row } from "@tanstack/react-table"
import { capitaliseWords } from "@/utils/strings/capitalisation"
import type { StudentTableRow } from "@/utils/types/data/ranking"
import type { FilterOption } from "./FilterBtn"

export const enrollAllowedOpts: FilterOption<boolean>[] = [
  {
    originalValue: true,
    value: "si",
    label: "Si",
  },
  {
    originalValue: false,
    value: "no",
    label: "No",
  },
]

export const enrollStatusOpts: FilterOption<string>[] = [
  {
    originalValue: "assegnato",
    value: "assegnato",
    label: "Assegnato",
  },
  {
    originalValue: "prenotato",
    value: "prenotato",
    label: "Prenotato",
  },
]

export const OFA_COLUMN_PREFIX = "ofa_"

function boolFilterFn(
  row: Row<StudentTableRow>,
  id: string,
  filter: string[] | undefined
): boolean {
  if (!filter || filter.length === 0) return true
  const boolVal: boolean | undefined = row.getValue(id)
  if (boolVal === undefined) return false
  return filter.includes(Formatter.displayBool(boolVal).toLowerCase())
}

// biome-ignore lint/complexity/noStaticOnlyClass: TODO I want it this way for now
class Formatter {
  static displayString(value?: string): string {
    if (value === undefined) return "-"
    return value
  }

  static displayBool(value?: boolean): string {
    if (value === undefined) return "-"
    return value ? "Si" : "No"
  }

  static displayScore(value?: number): string {
    if (value === undefined) return "-"
    return value.toFixed(2)
  }

  static displayHash(value?: string): string {
    if (value === undefined) return "-"
    return value.slice(0, 10)
  }

  static displayOption<T>(value: string, options: FilterOption<T>[]) {
    if (value === "-") return "-"

    const option = options.find(
      (opt) => opt.value.toLowerCase() === value.toLowerCase()
    )
    if (!option) return "-"

    return (
      <div className="flex items-center justify-center">
        {option.icon && <option.icon className="mr-2 h-4 w-4" />}
        <span>{option.label}</span>
      </div>
    )
  }
}

export function getColumns(
  rows: StudentTableRow[]
): ColumnDef<StudentTableRow>[] {
  return [
    {
      header: "Posizione",
      columns: [
        {
          accessorKey: "position",
          header: "Merito",
          cell: ({ getValue }) => {
            const value = getValue()
            return Formatter.displayString(value)
          },
        },
        {
          header: "Corso",
          accessorFn: ({ course }) => {
            return course?.position
          },
          cell: ({ getValue }) => {
            const value = getValue()
            return Formatter.displayString(value)
          },
        },
      ],
    },
    {
      header: "Punteggio",
      columns: [
        {
          accessorKey: "result",
          header: undefined,
          cell: ({ getValue }) => {
            const value = getValue()
            return Formatter.displayScore(value)
          },
        },
      ],
    },
    {
      header: "Immatricolazione",
      columns: [
        {
          accessorKey: "canEnroll",
          header: "Consentita",
          id: "canEnroll",
          accessorFn: (row) => {
            if (row.course) return row.course.canEnroll
            return row.canEnroll
          },
          cell: ({ getValue }) => {
            const value = getValue()
            const str = Formatter.displayBool(value)
            return Formatter.displayOption(str, enrollAllowedOpts)
          },
          filterFn: boolFilterFn,
        },
        // {
        //   accessorKey: "enrollStatus",
        //   header: "Stato",
        //   id: "enrollStatus",
        //   cell: ({ getValue }) => {
        //     const value = getValue();
        //     const str = Formatter.displayString(value);
        //     return Formatter.displayOption(str, enrollStatusOpts);
        //   },
        //   filterFn: (row, id, filter) => {
        //     const value: string | undefined = row.getValue(id);
        //     if (!filter) return true;
        //     if (!value) return false;
        //     return filter.includes(value.toLowerCase());
        //   },
        // },
        {
          id: "canEnrollCourse",
          header: "Corso",
          accessorFn: (row) => {
            if (!row.canEnroll || !row.course) return "-"
            if (row.course && !row.course.canEnroll) return "-"

            return row.course.location
              ? `${row.course.title} (${row.course.location})`
              : row.course.title
          },
          cell: ({ getValue }) => {
            const value = getValue()
            const str = Formatter.displayString(value)
            return capitaliseWords(str)
          },
        },
      ],
    },
    {
      id: "ofa",
      header: "Ofa",
      columns:
        rows.length > 0
          ? Object.keys(rows[0].ofa).map((k) => ({
              id: `${OFA_COLUMN_PREFIX}${k}`,
              header: k,
              accessorFn: (row) => row.ofa[k],
              filterFn: boolFilterFn,
              cell: ({ getValue }) => {
                const value = getValue()
                return Formatter.displayBool(value)
              },
            }))
          : [],
    },
    {
      header: "Risultati singole sezioni",
      id: "sectionsResults",
      columns:
        rows.length > 0 && rows[0].sectionsResults
          ? Object.keys(rows[0].sectionsResults).map((k) => ({
              header: k,
              accessorFn: (row) => row.sectionsResults?.[k],
              cell: ({ getValue }) => {
                const value = getValue()
                return Formatter.displayScore(value)
              },
            }))
          : [],
    },
    {
      header: "Risposte corrette",
      columns: [
        {
          accessorKey: "englishResult",
          header: "Inglese",
          cell: ({ getValue }) => {
            const value = getValue()
            return Formatter.displayString(value)
          },
        },
      ],
    },
    {
      header: "Dati personali",
      columns: [
        {
          accessorKey: "id",
          header: "Matricola (Hash)",
          id: "id",
          cell: ({ getValue }) => {
            const value = getValue()
            return Formatter.displayHash(value)
          },
          enableColumnFilter: true,
          enableGlobalFilter: true,
          filterFn: (
            row: Row<StudentTableRow>,
            id: string,
            filterValue: string
          ): boolean => {
            const value: string | undefined = row.getValue(id)
            if (!filterValue || !value) return true
            return value.slice(0, 10) === filterValue.slice(0, 10)
          },
        },
        {
          id: "birthDate",
          accessorKey: "birthDate",
          header: "Data di nascita",
          cell: ({ getValue }) => {
            const value = getValue()
            return Formatter.displayString(value)
          },
        },
      ],
    },
  ]
}
