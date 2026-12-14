import {
  createHashHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { createRoot } from "react-dom/client"
import { DEFAULT_LOCALE, localizePath, splitLocalePath } from "./i18n/config"
import { routeTree } from "./routeTree.gen"
import "./index.css"

// Set up a Router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
  history: createHashHistory(), // gh pages
  // The routes don't know about languages: `/#/en/about` is matched as `/about`, and while an English page is shown
  // every link the router builds gets the `/en` back. The language switch keys the page by its language (see
  // `__root.tsx`), so every link on screen is rebuilt in the new one.
  rewrite: {
    input: ({ url }) => {
      const { locale, pathname } = splitLocalePath(url.pathname)
      if (locale === DEFAULT_LOCALE) return undefined
      url.pathname = pathname
      return url
    },
    output: ({ url }) => {
      const current = new URL(router.latestLocation.publicHref, url)
      const { locale } = splitLocalePath(current.pathname)
      if (locale === DEFAULT_LOCALE) return undefined
      url.pathname = localizePath(url.pathname, locale)
      return url
    },
  },
})

// Register things for typesafety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

// biome-ignore lint/style/noNonNullAssertion: trust me
const rootElement = document.getElementById("root")!

if (!rootElement.innerHTML) {
  const root = createRoot(rootElement)
  root.render(<RouterProvider router={router} />)
}
