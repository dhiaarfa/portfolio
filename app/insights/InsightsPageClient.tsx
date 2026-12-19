"use client"

import { Link } from "@/components/locale-link"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import type React from "react"
import { useMemo, useState } from "react"
import { useAutoAnimate } from "@formkit/auto-animate/react"
import { useLanguage } from "@/components/language-provider"
import NewsletterSection from "@/components/newsletter-section"
import { publishedInsightArticles, type InsightCategory } from "@/lib/insights"

type Filter = "all" | InsightCategory

const serviceLabels: Record<InsightCategory, string> = {
  Design: "insightsCatDesign",
  Training: "insightsCatTraining",
  Development: "insightsCatDev",
}

export default function InsightsPageClient() {
  const { t, language } = useLanguage()
  const [filter, setFilter] = useState<Filter>("all")
  // Smooths the list reflow when a category filter narrows/widens the
  // result set (Master to-do list, Tier 6).
  const [articlesListRef] = useAutoAnimate<HTMLDivElement>()
  const articles = publishedInsightArticles()

  const featured = articles.find((a) => a.featured) ?? articles[0]

  const filtered = useMemo(() => {
    const list = filter === "all" ? articles : articles.filter((a) => a.category === filter)
    return list.filter((a) => a.slug !== featured?.slug)
  }, [articles, filter, featured?.slug])

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t("insights.filterAll") },
    { id: "Design", label: t("insightsCatDesign") },
    { id: "Training", label: t("insightsCatTraining") },
    { id: "Development", label: t("insightsCatDev") },
  ]

  const fmtDate = (iso: string) =>
    new Intl.DateTimeFormat(language === "ar" ? "ar-TN" : language === "fr" ? "fr-FR" : "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso))

  const desk = [
    ["mic", "62%", "58%", "-10deg", 36, 0],
    ["pantone", "-2%", "6%", "-8deg", 30, 1],
    ["app-claude", "86%", "10%", "9deg", 11, 2],
    ["app-ai", "8%", "70%", "-7deg", 8, 3],
  ] as const

  return (
    <main id="main-content" className="ep ep-ins">
      <header className="ep-wrap ep-hero">
        <div className="ep-hero-txt">
          <p className="ep-mono ep-kicker">({t("insights.title")})</p>
          <h1 className="ep-h1 ep-h1-m">{t("insights.heroTitle")}</h1>
          <p className="ep-lede">{t("insights.subtitle")}</p>
          <p className="ep-note">{t("insights.note")}</p>
        </div>
        <div className="ep-desk-wrap" aria-hidden>
          <div className="ep-desk ep-idesk">
            <figure className="ep-pola ep-pola-sq">
              <Image src="/images/photos/dhia-laptop-classroom.jpg" alt="" width={560} height={560} priority sizes="(max-width: 760px) 56vw, 290px" />
              <figcaption>Mohamed Dhia Arfa</figcaption>
            </figure>
            {desk.map(([f, x, y, r, w, i]) => (
              <span key={f} className="ep-objw" style={{ "--x": x, "--y": y, "--w": `${w}%` } as React.CSSProperties}>
                <Image src={`/img/e/${f}.webp`} alt="" width={320} height={320} sizes="(max-width: 760px) 34vw, 190px" className={f.startsWith("app-") ? "ep-obj ep-app" : "ep-obj"} style={{ "--r": r, "--i": i } as React.CSSProperties} />
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="ep-wrap">
        <div className="ep-chips ep-chips-line">
          {filters.map((f) => (
            <button key={f.id} type="button" onClick={() => setFilter(f.id)} aria-pressed={filter === f.id} className="ep-chip">
              {f.label}
              <span className="ep-chip-n">
                {f.id === "all" ? articles.length : articles.filter((a) => a.category === f.id).length}
              </span>
            </button>
          ))}
        </div>

        {featured && (filter === "all" || featured.category === filter) && (
          <article className="ep-feat">
            <Link href={`/insights/${featured.slug}`} className="ep-feat-in group">
              <div className="ep-feat-img">
                <Image src={featured.thumbnail} alt="" fill priority sizes="(max-width: 900px) 92vw, 600px" className="object-cover" />
              </div>
              <div className="ep-feat-txt">
                <p className="ep-mono">
                  ({t("insights.featured")}) · {t(featured.categoryKey)} · {featured.readMin} min · <time dateTime={featured.date}>{fmtDate(featured.date)}</time>
                </p>
                <h2 className="ep-h2 ep-feat-h">{t(featured.titleKey)}</h2>
                <p className="ep-cardp">{t(featured.excerptKey)}</p>
                <span className="ep-link">
                  {t("insights.readArticle")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </div>
            </Link>
          </article>
        )}

        <div ref={articlesListRef} className="ep-list">
          {filtered.map((article, i) => (
            <article key={article.slug} className="ep-item group">
              <span className="ep-mono ep-item-n">({String(i + 1).padStart(2, "0")})</span>
              {/* Same target as the title link: hidden from screen readers and
                  the tab order so it is not an unnamed link. */}
              <Link href={`/insights/${article.slug}`} className="ep-item-img" aria-hidden tabIndex={-1}>
                <Image src={article.thumbnail} alt="" fill sizes="(max-width: 640px) 92vw, 220px" className="object-cover" />
              </Link>
              <div className="ep-item-txt">
                <p className="ep-mono">
                  {t(article.categoryKey)} · {article.readMin} min · <time dateTime={article.date}>{fmtDate(article.date)}</time>
                </p>
                <h2 className="ep-h3 ep-item-h">
                  <Link href={`/insights/${article.slug}`}>{t(article.titleKey)}</Link>
                </h2>
                <p className="ep-cardp line-clamp-2">{t(article.excerptKey)}</p>
                <div className="ep-item-links">
                  <Link href={`/insights/${article.slug}`} className="ep-link">
                    {t("insights.readArticle")}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                  <Link href={article.servicePath} className="ep-quiet">
                    {t("insights.viewServices")} → {t(serviceLabels[article.category])}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* Navbar CTA on /insights is "Get new posts by email" and points here. */}
      <NewsletterSection />
    </main>
  )
}
