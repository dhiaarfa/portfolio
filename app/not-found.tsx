"use client"

import { useEffect } from "react"

import type React from "react"
import Image from "next/image"
import { Link, localizeHref } from "@/components/locale-link"
import { ArrowRight } from "lucide-react"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import { useLanguage } from "@/components/language-provider"

// The home desk's objects, scattered: they wandered off too.
// [file, x, y, rotation, width % of the stage, float index, tag]
const STRAYS = [
  ["football", "4%", "52%", "0deg", 13, 0, "01"],
  ["camera-polaroid", "74%", "16%", "8deg", 21, 1, "02"],
  ["clapper", "80%", "56%", "-9deg", 15, 2, "03"],
  ["app-ps", "14%", "20%", "-8deg", 6.5, 3, ""],
  ["app-claude", "66%", "74%", "7deg", 5, 4, ""],
] as const

export default function NotFound() {
  const { t, language, setLanguage } = useLanguage()
  // A missing /fr/... or /ar/... page answers in that language (the root 404 has no locale of its own).
  useEffect(() => {
    const m = window.location.pathname.match(/^\/(fr|ar)(\/|$)/)
    if (m && m[1] !== language) setLanguage(m[1] as "fr" | "ar")
  }, [language, setLanguage])
  // the 404 has no language twin, so its links get the shown language explicitly
  const lp = (h: string) => (language === "en" ? h : localizeHref(h, `/${language}`))
  const places = [
    ["/designer", t("notFoundDesignLabel")],
    ["/trainer", t("notFoundTrainingLabel")],
    ["/developer", t("notFoundWebDevLabel")],
  ] as const

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main id="main-content" className="ep ep-404 flex-1">
        <div className="ep-404-stage">
          {STRAYS.map(([f, x, y, r, w, i, tag]) => (
            <span key={f} className="ep-objw" style={{ "--x": x, "--y": y, "--w": `${w}%` } as React.CSSProperties} aria-hidden>
              <Image src={`/img/e/${f}.webp`} alt="" width={320} height={320} priority={i < 3} sizes="(max-width: 760px) 24vw, 220px" className={f.startsWith("app-") ? "ep-obj ep-app" : "ep-obj"} style={{ "--r": r, "--i": i } as React.CSSProperties} />
              {tag && <span className="ep-tag">({tag})</span>}
            </span>
          ))}

          <div className="ep-404-txt">
            <p className="ep-404-n" aria-hidden>404</p>
            <h1 className="ep-h1 ep-404-h">{t("notFoundHeading")}</h1>
            <p className="ep-lede ep-404-d">{t("notFoundDesc")}</p>

            <ul className="ep-404-places">
              {places.map(([href, label], k) => (
                <li key={href}>
                  <Link href={lp(href)}>
                    <span className="ep-mono">({String(k + 1).padStart(2, "0")})</span>
                    {label}
                    <ArrowRight className="ep-404-arr" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="he-btns ep-404-btns">
              <Link href={lp("/")} className="he-pill">
                {t("notFoundGoHome")}
              </Link>
              <Link href={lp("/freebies")} className="he-pill he-ghost">
                {t("notFoundFreeResources")}
              </Link>
              <Link href={lp("/#contact")} className="he-pill he-ghost">
                {t("contact")}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
