"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/components/language-provider"

const noop = () => () => {}

/** Plain text toggle, used in the footer and the phone menu. It names the
 *  theme you would switch to. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme()
  const { t } = useLanguage()
  // The saved theme only exists in the browser; until then assume the default.
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const dark = mounted && resolvedTheme === "dark"
  return (
    <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} className={`link min-h-11 text-start ${className}`}>
      {dark ? t("themeToLight") : t("themeToDark")}
    </button>
  )
}