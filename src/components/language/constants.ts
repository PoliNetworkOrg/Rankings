import type { Locale } from "@/i18n/config"

/**
 * Words written in the language they lead to, not in the page's: whoever needs the other language is the one who reads
 * them. They live here rather than in the messages, which hold only the language of the page.
 */
export const IN_OWN_LANGUAGE: Record<
  Locale,
  {
    short: string
    readIn: string
    banner: string
    switch: string
    stay: string
  }
> = {
  it: {
    short: "IT",
    readIn: "Leggi questa pagina in italiano",
    banner: "Questa pagina è disponibile anche in italiano.",
    switch: "Leggi in italiano",
    stay: "Resta in inglese",
  },
  en: {
    short: "EN",
    readIn: "Read this page in English",
    banner: "This page is also available in English.",
    switch: "Read in English",
    stay: "Stay in Italian",
  },
}
