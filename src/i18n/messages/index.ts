import type { Locale } from "@/i18n/config"
import it from "./it"
import type { Messages } from "./types"

export type { Messages }

/**
 * Italian, the default, is in the main bundle so the first page renders without waiting for another file. English is
 * its own chunk, downloaded only by English pages.
 */
const loaders: Record<Locale, () => Promise<{ default: Messages }>> = {
  it: async () => ({ default: it }),
  en: () => import("./en"),
}

export async function loadMessages(locale: Locale): Promise<Messages> {
  return (await loaders[locale]()).default
}
