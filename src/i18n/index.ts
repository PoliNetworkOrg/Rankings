import type { NamespaceKeys, NestedKeyOf, useTranslations } from "use-intl"
import type { Locale } from "./config"
import type { Messages } from "./messages"

declare module "use-intl" {
  interface AppConfig {
    Locale: Locale
    Messages: Messages
  }
}

/** Every date is written as it reads in Milan */
export const TIME_ZONE = "Europe/Rome"

type Namespace = NamespaceKeys<Messages, NestedKeyOf<Messages>>

/** The translator of a namespace, for helpers that receive it from a component (`getColumns(rows, t)`) */
export type Translator<N extends Namespace> = ReturnType<
  typeof useTranslations<N>
>
