import { useTranslations } from "use-intl"
import { FetchError, NotFoundError } from "@/utils/errors"

/** What to tell the visitor about an error, in the page's language: the errors we throw have their own message */
export function useErrorMessage() {
  const t = useTranslations("common.errors")
  return (error: Error) => {
    if (error instanceof NotFoundError) return t("notFound")
    if (error instanceof FetchError) return t("fetch")
    return error.message
  }
}
