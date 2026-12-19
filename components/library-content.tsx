"use client"

import type React from "react"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

/**
 * Dhia's movies / series / documentaries library (Oct 2026). The list lives
 * in a Google Sheet he keeps up to date, so the page embeds the sheet instead
 * of copying it: edits show up here without a deploy. The sheet must stay
 * shared as "Anyone with the link can view" or the embed shows a sign-in box.
 */
const SHEET_ID = "1c7JAhAeMp1XFuII_5rtSOrM3uFgN1ruzPC5Stdwzi_E"
const GID = "1266934899"
const EMBED_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/preview?gid=${GID}`
// Dec 2026 audit: was the /edit view. /htmlview opens a plain read-only
// page, so the link never looks like an invitation to edit the sheet.
const OPEN_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/htmlview?gid=${GID}`

type Lang = "en" | "fr" | "ar"

const COPY: Record<Lang, { label: string; title: string; intro: string; open: string; frame: string }> = {
  en: {
    label: "Off the clock",
    title: "My movie, series & documentary library",
    intro:
      "The movies, series and documentaries I've watched, the ones I recommend, and what's next on my list. It updates live from my own sheet.",
    open: "Open in Google Sheets",
    frame: "Movies, series and documentaries library",
  },
  fr: {
    label: "Hors du travail",
    title: "Ma bibliothèque de films, séries et documentaires",
    intro:
      "Les films, séries et documentaires que j'ai vus, ceux que je recommande et ceux qui m'attendent. La liste se met à jour en direct depuis mon tableau.",
    open: "Ouvrir dans Google Sheets",
    frame: "Bibliothèque de films, séries et documentaires",
  },
  ar: {
    label: "خارج العمل",
    title: "مكتبتي من الأفلام والمسلسلات والوثائقيات",
    intro:
      "الأفلام والمسلسلات والوثائقيات التي شاهدتها، وما أوصي به، وما سأشاهده لاحقًا. القائمة تتحدّث مباشرة من جدولي الخاص.",
    open: "فتح في Google Sheets",
    frame: "مكتبة الأفلام والمسلسلات والوثائقيات",
  },
}

export default function LibraryContent() {
  const { language } = useLanguage()
  const lang: Lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const c = COPY[lang]

  // Mohamed's photo with the things of an evening in front of a screen
  const desk = [
    ["clapper", "-2%", "2%", "-7deg", 33, 0],
    ["filmstrip", "80%", "34%", "6deg", 17, 1],
    ["headphones", "4%", "66%", "8deg", 30, 2],
  ] as const

  return (
    <div className="ep ep-lib">
      <section className="ep-wrap ep-hero">
        <div className="ep-hero-txt">
          <p className="ep-mono ep-kicker">({c.label})</p>
          <h1 className="ep-h1 ep-h1-m">{c.title}</h1>
          <p className="ep-lede">{c.intro}</p>
          <div className="he-btns">
            <a href={OPEN_URL} target="_blank" rel="noopener noreferrer" className="he-pill he-ghost">
              {c.open}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="ep-desk-wrap" aria-hidden>
          <div className="ep-desk ep-ldesk">
            <figure className="ep-pola">
              <Image src="/images/photos/dhia-red-polo.jpg" alt="" width={560} height={560} priority sizes="(max-width: 760px) 56vw, 290px" />
              <figcaption>Mohamed Dhia Arfa</figcaption>
            </figure>
            {desk.map(([f, x, y, r, w, i]) => (
              <span key={f} className="ep-objw" style={{ "--x": x, "--y": y, "--w": `${w}%` } as React.CSSProperties}>
                <Image src={`/img/e/${f}.webp`} alt="" width={320} height={320} sizes="(max-width: 760px) 34vw, 190px" className="ep-obj" style={{ "--r": r, "--i": i } as React.CSSProperties} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="ep-wrap ep-sheet-sec">
        {/* Visually hidden h2 so the outline doesn't jump from this h1 to the
            footer's h3 (heading-level skip flagged by the OpenSEO audit). */}
        <h2 className="sr-only">{c.frame}</h2>
        <div className="ep-sheet">
          <p className="ep-mono ep-sheet-bar" aria-hidden>{c.frame}</p>
          <iframe src={EMBED_URL} title={c.frame} loading="lazy" className="ep-sheet-frame" />
        </div>
      </section>
    </div>
  )
}
