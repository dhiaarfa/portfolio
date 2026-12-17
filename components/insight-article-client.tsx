"use client"

import Image from "next/image"
import { markdownH2s } from "@/lib/heading-id"
import { formatDate } from "@/lib/format-date"
import { useLanguage } from "@/components/language-provider"
import { LLink } from "@/components/l-link"
import InsightArticleBody from "@/components/insight-article-body"
import type { InsightArticleMeta } from "@/lib/insights"
import type { InsightContentLocale } from "@/lib/insights-content"

type Props = {
  article: InsightArticleMeta
  content: Record<InsightContentLocale, string>
  related: InsightArticleMeta[]
}

const CTA = {
  Design: { key: "insightsCtaDesign", href: "/designer" },
  Training: { key: "insightsCtaTraining", href: "/trainer" },
  Development: { key: "insightsCtaDev", href: "/developer" },
} as const

export default function InsightArticleClient({ article, content, related }: Props) {
  const { t, language } = useLanguage()
  const body = content[language] ?? content.en
  const toc = markdownH2s(body)
  const date = article.updated ?? article.date
  const cta = CTA[article.category]

  return (
    <article>
      <header className="wrap page-top">
        <p className="meta mb-5"><LLink href="/insights" className="link !font-normal">{t("insights.title")}</LLink>, {t(article.categoryKey)}</p>
        <h1 className="max-w-[20em] !text-[clamp(1.875rem,4vw,3.5rem)]">{t(article.titleKey)}</h1>
        {/* Author link and machine-readable date: signals readers and search
            engines both use. */}
        <p className="mt-6 text-muted-foreground">
          <LLink href="/about" rel="author" className="link">Mohamed Dhia Arfa</LLink>, <time dateTime={date}>{formatDate(date, language)}</time>, {t("insightsMinRead", { min: article.readMin })}
        </p>
        <div className="shot mt-10 aspect-[16/10] lg:aspect-[21/9]">
          <Image src={article.thumbnail} alt="" fill priority sizes="(min-width: 1440px) 1320px, 100vw" className="object-cover" />
        </div>
      </header>

      <div className="wrap grid12 section items-start">
        {toc.length >= 3 && (
          <nav aria-label={t("insightsToc")} className="lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:col-span-3">
            <p className="mb-2 text-sm font-semibold">{t("insightsToc")}</p>
            <ol className="text-sm">
              {toc.map((h) => (
                <li key={h.id}><a href={`#${h.id}`} className="block py-1.5 text-muted-foreground decoration-1 underline-offset-4 hover:text-foreground hover:underline">{h.text}</a></li>
              ))}
            </ol>
          </nav>
        )}
        <div className="lg:col-span-8 lg:col-start-5">
          <InsightArticleBody content={body} />
          <div className="mt-16 border-t border-foreground pt-6">
            <p className="font-display text-[1.375rem] font-semibold leading-snug">{t(cta.key)}</p>
            <p className="mt-3"><LLink href={cta.href} className="link inline-flex min-h-11 items-center">{t("insightsCtaBtn")}</LLink></p>
          </div>
          {related.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-16">
              <h2 id="related-heading" className="mb-4 !text-[1.375rem]">{t("insightsRelatedHeading")}</h2>
              <ul className="rows">
                {related.map((r) => (
                  <li key={r.slug}>
                    <LLink href={`/insights/${r.slug}`} className="group block py-4">
                      <span className="block font-semibold decoration-1 underline-offset-4 group-hover:underline">{t(r.titleKey)}</span>
                      <span className="meta">{formatDate(r.date, language)}</span>
                    </LLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  )
}
