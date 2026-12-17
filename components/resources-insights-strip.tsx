"use client"

import { useLanguage } from "@/components/language-provider"
import { LLink } from "@/components/l-link"
import { publishedInsightArticles, type InsightCategory } from "@/lib/insights"

const CATEGORY = { design: "Design", training: "Training", development: "Development" } as const satisfies Record<string, InsightCategory>

const COPY = {
  en: { heading: "From my notes", articles: "All articles", templates: "Free templates" },
  fr: { heading: "Dans mes notes", articles: "Tous les articles", templates: "Modèles gratuits" },
  ar: { heading: "من ملاحظاتي", articles: "كل المقالات", templates: "قوالب مجانية" },
} as const

/** Three articles on the page's subject, as a reading list. */
export default function ResourcesInsightsStrip({ focus }: { focus: keyof typeof CATEGORY }) {
  const { t, language } = useLanguage()
  const c = COPY[language]
  const articles = publishedInsightArticles().filter((a) => a.category === CATEGORY[focus]).slice(0, 3)
  if (!articles.length) return null
  return (
    <section aria-labelledby="notes-heading" className="pb-[clamp(72px,9.5vw,144px)]">
      <div className="wrap grid12">
        <div className="lg:col-span-4">
          <h2 id="notes-heading">{c.heading}</h2>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <LLink href="/insights" className="link inline-flex min-h-11 items-center">{c.articles}</LLink>
            <LLink href={`/freebies?category=${focus}`} className="link inline-flex min-h-11 items-center">{c.templates}</LLink>
          </p>
        </div>
        <ul className="rows lg:col-span-8">
          {articles.map((a) => (
            <li key={a.slug}>
              <LLink href={`/insights/${a.slug}`} className="group block py-5">
                <span className="block font-semibold decoration-1 underline-offset-4 group-hover:underline">{t(a.titleKey)}</span>
                <span className="meta block max-w-[70ch]">{t(a.excerptKey)}</span>
              </LLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
