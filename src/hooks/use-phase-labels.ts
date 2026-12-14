import { useLocale, useTranslations } from "use-intl"
import { capitaliseWords } from "@/utils/strings/capitalisation"
import {
  numberToOrdinalString,
  numberToOrdinalStringEn,
  numberToRoman,
} from "@/utils/strings/numbers"
import type { Phase } from "@/utils/types/data/phase"

/** The names of a phase and of its rankings, in the page's language */
export function usePhaseLabels() {
  const t = useTranslations("phase")
  const locale = useLocale()

  return {
    /** The heading of the rankings of a phase: "Prima Fase" */
    group(primary: number): string {
      if (primary === 0) return t("phase.general")
      const ordinal =
        locale === "it"
          ? numberToOrdinalString(primary, "a")
          : numberToOrdinalStringEn(primary)
      return t("phase.group", { ordinal: capitaliseWords(ordinal) })
    },
    /** The phase of a ranking: "1ª Fase" (`extended`) or "I Fase" */
    phase({ primary }: Phase, extended?: boolean): string {
      if (primary === 0) return t("phase.general")
      return extended
        ? t("phase.ordinal", { number: primary })
        : t("phase.roman", { number: numberToRoman(primary) })
    },
    /** The ranking within its phase: "2ª Graduatoria" (`extended`) or "II Grad." */
    ranking({ secondary }: Phase, extended?: boolean): string {
      if (!secondary)
        return extended ? t("ranking.general") : t("ranking.generalShort")
      return extended
        ? t("ranking.ordinal", { number: secondary })
        : t("ranking.roman", { number: numberToRoman(secondary) })
    },
    /** The ranking's button in the list of a phase: "2ª" or "Generale" */
    button({ secondary }: Phase): string {
      if (secondary === 0) return t("ranking.generalShort")
      return t("ranking.button", { number: secondary })
    },
    extraEu: t("extraEu"),
  }
}
