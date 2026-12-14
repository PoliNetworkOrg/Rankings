import type { Column, Header, Table } from "@tanstack/react-table"
import type { StudentTableRow } from "@/utils/types/data/ranking"

export function getHeaderBorder(
  header: Header<StudentTableRow, unknown>,
  headersLength: number
): string {
  if (header.isPlaceholder || headersLength === 1) return ""
  if (header.index === 0) return "border-r"
  if (header.index === headersLength - 1) return "border-l"
  return "border-x"
}

export function getRowSpan(header: Header<StudentTableRow, unknown>): number {
  if (header.isPlaceholder || !header.column.columnDef.header) return 0
  if (header.depth === 1 && header.subHeaders.length > 0) {
    if (!header.subHeaders[0].column.columnDef.header) return 2
  }

  return 1
}

const CSV_SEPARATOR = ";"

function csvHeader(column: Column<StudentTableRow, unknown>): string {
  const own = column.columnDef.header
  const parent = column.parent?.columnDef.header
  return [parent, own].filter((h) => typeof h === "string").join(" - ")
}

function csvValue(value: unknown): string {
  if (value === undefined || value === null) return ""
  if (typeof value === "boolean") return value ? "Si" : "No"
  // decimal comma, consistent with the ';' separator (Italian locale)
  if (typeof value === "number") return String(value).replace(".", ",")
  return String(value)
}

function csvEscape(value: string): string {
  if (/[";\r\n]/.test(value)) return `"${value.replaceAll('"', '""')}"`
  return value
}

/**
 * Builds a CSV of every row matching the current filters (all pages),
 * with the columns currently visible in the table.
 */
export function tableToCsv(table: Table<StudentTableRow>): string {
  const columns = table.getVisibleLeafColumns()

  const lines = [columns.map((c) => csvEscape(csvHeader(c)))]
  for (const row of table.getFilteredRowModel().rows) {
    lines.push(columns.map((c) => csvEscape(csvValue(row.getValue(c.id)))))
  }

  return lines.map((l) => l.join(CSV_SEPARATOR)).join("\r\n")
}

export function downloadCsv(csv: string, filename: string): void {
  // BOM so that Excel opens the file as UTF-8
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" })
  const url = window.URL.createObjectURL(blob)

  const a = document.createElement("a")
  a.href = url
  a.download = `${filename ?? "data"}.csv`
  a.click()

  a.remove()

  window.URL.revokeObjectURL(url)
}
