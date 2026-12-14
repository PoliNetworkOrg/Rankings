import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createRootRoute, Outlet } from "@tanstack/react-router"
import { StrictMode, useEffect } from "react"
import { IconContext } from "react-icons"
import { IntlProvider } from "use-intl"
import DevSettings from "@/components/DevSettings"
import Layout from "@/components/Layout"
import { LanguageBanner } from "@/components/language/language-banner"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import ContextProvider from "@/contexts/ContextProvider"
import { TIME_ZONE } from "@/i18n"
import { splitLocalePath } from "@/i18n/config"
import { loadMessages } from "@/i18n/messages"

export const queryClient = new QueryClient()
export const Route = createRootRoute({
  // The language is the URL's (`/#/en/…` is English, everything else Italian). Pages read it, and its messages, with
  // `useTranslations` and `useLocale`.
  beforeLoad: async ({ location }) => {
    const { locale } = splitLocalePath(
      new URL(location.publicHref, "http://localhost").pathname
    )
    return { locale, messages: await loadMessages(locale) }
  },
  component: RootComponent,
})

function RootComponent() {
  const { locale, messages } = Route.useRouteContext()

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <StrictMode>
      <IntlProvider locale={locale} messages={messages} timeZone={TIME_ZONE}>
        <ContextProvider>
          <IconContext.Provider
            value={{ style: { verticalAlign: "middle", fontSize: "26px" } }}
          >
            <TooltipProvider>
              <QueryClientProvider client={queryClient}>
                {/* Keyed by language: switching it rebuilds every link with the new `/en` prefix, or without it */}
                <Layout key={locale}>
                  <Outlet />

                  {import.meta.env.DEV && <DevSettings />}
                </Layout>
                <LanguageBanner />
                <Toaster richColors position="bottom-center" />
              </QueryClientProvider>
            </TooltipProvider>
          </IconContext.Provider>
        </ContextProvider>
      </IntlProvider>
    </StrictMode>
  )
}
