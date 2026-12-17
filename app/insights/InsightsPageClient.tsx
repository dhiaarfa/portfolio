"use client"

import Image from "next/image"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { LLink } from "@/components/l-link"
import NewsletterSection from "@/components/newsletter-section"
import { formatDate } from "@/lib/format-date"
import { publishedInsightArticles, type InsightCategory } from "@/lib/insights"

type Filter = "all" | InsightCategory

/** Articles, newest first: one lead story, then dated rows. */
export default function InsightsPageClient() {
  const { t, language } = useLanguage()
  const [filter, setFilter] = useState<Filter>("all")
  const articles = [...publishedInsightArticles()].sort((a, b) => b.date.localeCompare(a.date))
  const list = filter === "all" ? articles : articles.filter((a) => a.category === filter)
  const [lead, ...rest] = list

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t("insights.filterAll") },
    { id: "Design", label: t("insightsCatDesign") },
    { id: "Training", label: t("insightsCatTraining") },
    { id: "Development", label: t("insightsCatDev") },
  ]

  return (
    <main id="main-content">
      <header className="wrap page-top">
        <div className="grid12 items-end">
          <h1 className="lg:col-span-7">{t("insights.title")}</h1>
          <p className="max-w-[44ch] text-muted-foreground lg:col-span-4 lg:col-start-9">{t("insights.subtitle")}</p>
        </div>
        <div role="group" aria-label={t("insights.title")} className="mt-12 flex gap-x-7 overflow-x-auto border-b border-border scrollbar-hide">
          {filters.map((f) => (
            <button key={f.id} type="button" onClick={() => setFilter(f.id)} aria-pressed={filter === f.id} className="tab -mb-px shrink-0">
              {f.label} <span className="tnum font-normal">{f.id === "all" ? articles.length : articles.filter((a) => a.category === f.id).length}</span>
            </button>
          ))}
        </div>
      </header>

      <div className="wrap pb-[clamp(72px,9.5vw,144px)] pt-12">
        {lead && (
          <article className="mb-16">
            <LLink href={`/insights/${lead.slug}`} className="group grid12 items-center !gap-y-5">
              <span className="shot block aspect-[16/10] lg:col-span-7">
                <Image src={lead.thumbnail} alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
              </span>
              <span className="block lg:col-span-5 lg:ps-6">
                <span className="meta block"><time dateTime={lead.date}>{formatDate(lead.date, language)}</time>, {t(lead.categoryKey)}</span>
                <h2 className="mt-2 !text-[clamp(1.5rem,2.5vw,2.25rem)] decoration-1 underline-offset-[0.2em] group-hover:underline">{t(lead.titleKey)}</h2>
                <span className="mt-4 block max-w-[50ch] text-muted-foreground">{t(lead.excerptKey)}</span>
              </span>
            </LLink>
          </article>
        )}
        <ul className="rows">
          {rest.map((a) => (
            <li key={a.slug}>
              <article>
                <LLink href={`/insights/${a.slug}`} className="group grid grid-cols-[88px_minmax(0,1fr)] gap-x-5 py-6 sm:grid-cols-[180px_minmax(0,1fr)] lg:grid-cols-[11rem_minmax(0,1fr)_220px] lg:gap-x-6">
                  <span className="meta hidden lg:block">
                    <time dateTime={a.date} className="block">{formatDate(a.date, language)}</time>
                    <span className="block">{t(a.categoryKey)}</span>
                    <span className="block">{t("insightsMinRead", { min: a.readMin })}</span>
                  </span>
                  <span className="shot block aspect-square self-start sm:aspect-[3/2] lg:order-last">
                    <Image src={a.thumbnail} alt="" fill sizes="(min-width: 640px) 220px, 88px" className="object-cover" />
                  </span>
                  <span className="block">
                    <h2 className="!text-[clamp(1.125rem,1.6vw,1.375rem)] !leading-[1.35] !tracking-[-0.01em] decoration-1 underline-offset-[0.22em] group-hover:underline">{t(a.titleKey)}</h2>
                    <span className="mt-2 hidden max-w-[62ch] text-muted-foreground sm:block">{t(a.excerptKey)}</span>
                    <span className="meta mt-1 block lg:hidden"><time dateTime={a.date}>{formatDate(a.date, language)}</time>, {t(a.categoryKey)}</span>
                  </span>
                </LLink>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <NewsletterSection />
    </main>
  )
}
