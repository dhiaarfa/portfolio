"use client"

import { useRouter, usePathname } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { getLocalizedPath } from "@/lib/locale-routes"

const LANGUAGES = [
  { code: "en", short: "EN", label: "English" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "ar", short: "عربي", label: "العربية" },
] as const

/** Three words instead of an icon and a menu: one click, and the visitor sees
 *  which languages exist. `full` spells the names out (drawer, footer). */
export function LanguageToggle({ full = false, className = "" }: { full?: boolean; className?: string }) {
  const { language, setLanguage, t } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()

  const select = (next: (typeof LANGUAGES)[number]["code"]) => {
    if (next === language) return
    const target = pathname ? getLocalizedPath(pathname, next) : null
    setLanguage(next)
    if (target && target !== pathname) router.push(target)
  }

  return (
    <div role="group" aria-label={t("languageMenuLabel", { lang: language.toUpperCase() })} className={`inline-flex items-center ${full ? "gap-5" : "gap-1"} ${className}`}>
      {LANGUAGES.map(({ code, short, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={language === code}
          aria-label={full ? undefined : `${short}, ${label}`}
          onClick={() => select(code)}
          className={`inline-flex min-h-11 items-center justify-center text-sm ${full ? "" : "min-w-9"} ${code === "ar" ? "font-ar" : ""} ${
            language === code
              ? "font-semibold text-foreground underline decoration-1 underline-offset-[0.4em]"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {full ? label : short}
        </button>
      ))}
    </div>
  )
}