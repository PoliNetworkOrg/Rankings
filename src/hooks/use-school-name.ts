import { useTranslations } from "use-intl"
import type { School } from "@/utils/types/data/school"

/** A school's name in the page's language: the data and the URLs keep the Italian one */
export function useSchoolName() {
  const t = useTranslations("schools")
  return (school: School) => t(`${school}.name`)
}
