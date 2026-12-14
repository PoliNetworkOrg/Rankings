import { Link } from "@tanstack/react-router"
import { useContext } from "react"
import {
  MdOutlineDarkMode as DarkIcon,
  MdOutlineLightMode as LightIcon,
} from "react-icons/md"
import { useTranslations } from "use-intl"
import logo from "@/assets/logo3000.webp"
import DarkModeContext from "@/contexts/DarkModeContext"
import { LanguageToggle } from "./language/language-switch"
import { Button } from "./ui/button"

export default function Header() {
  const t = useTranslations("header")
  const tCommon = useTranslations("common")
  const { isDarkMode, toggleDarkMode } = useContext(DarkModeContext)
  return (
    <header className="w-full border-slate-800/20 border-b dark:border-slate-300/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <div className="flex flex-1">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-md text-black hover:no-underline dark:text-white"
          >
            <img
              alt={tCommon("meta.logoAlt")}
              src={logo}
              className="h-auto w-10"
            />
            <h1 className="text-lg">
              <span className="mr-2 font-extrabold max-[450px]:hidden">
                PoliNetwork
              </span>
              Rankings
            </h1>
          </Link>
        </div>
        <div className="flex items-center justify-end gap-1">
          <LanguageToggle />
          <Button
            variant="ghost"
            size="icon"
            className="text-xs"
            aria-label={isDarkMode ? t("theme.toLight") : t("theme.toDark")}
            onClick={toggleDarkMode}
          >
            {isDarkMode ? <DarkIcon /> : <LightIcon />}
          </Button>
        </div>
      </div>
    </header>
  )
}
