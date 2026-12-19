"use client"

import { Link } from "@/components/locale-link"
import Image from "next/image"
import { markdownH2s } from "@/lib/heading-id"
import { useLanguage } from "@/components/language-provider"
import InsightArticleBody from "@/components/insight-article-body"
import { InsightArticleCta } from "@/components/insight-article-cta"
import type { InsightArticleMeta } from "@/lib/insights"
import type { InsightContentLocale } from "@/lib/insights-content"

type Props = {
  article: InsightArticleMeta
  content: Record<InsightContentLocale, string>
  related: InsightArticleMeta[]
}

export default function InsightArticleClient({ article, content, related }: Props) {
  const { t, language } = useLanguage()
  const title = t(article.titleKey)
  const bodyContent = content[language] ?? content.en
  const toc = markdownH2s(bodyContent)

  return (
    <article className="ep ep-art">
      <header className="ep-art-col">
        <Link href="/insights" className="ep-back">
          {t("insightsBackToList")}
        </Link>
        <p className="ep-mono ep-art-meta">
          {t(article.categoryKey)} · {t("insightsMinRead", { min: article.readMin })}
        </p>
        <h1 className="ep-h1 ep-art-h1">{title}</h1>

        {/* Byline + publish date (Oct 2026): a visible author and a
            machine-readable <time> are E-E-A-T and freshness signals. Name is
            not translated; the date formats per language (UTC so it never
            shifts a day). */}
        <div className="ep-by">
          <Image src="/images/photos/dhia-main.png" alt="" width={72} height={72} sizes="36px" className="ep-by-face" />
          {/* rel="author" + link to /about: ties every article to the author
              page, so search engines connect the topic with his name. */}
          <Link href="/about" rel="author" className="ep-by-name">
            Mohamed Dhia Arfa
          </Link>
          <span aria-hidden>·</span>
          <time dateTime={article.updated ?? article.date} className="ep-mono">
            {new Intl.DateTimeFormat(language === "ar" ? "ar-TN" : language === "fr" ? "fr-FR" : "en-GB", {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(article.updated ?? article.date))}
          </time>
        </div>
      </header>

      {/* Hero image: the article's own photo, a little wider than the text. */}
      <div className="ep-art-img">
        <Image src={article.thumbnail} alt={title} fill priority sizes="(min-width: 1000px) 960px, 100vw" className="object-cover" />
      </div>

      <div className="ep-art-col">
        {/* Table of contents from the body's ## headings: jump links for
            readers, and a structure search engines can show as sitelinks. */}
        {toc.length >= 3 && (
          <nav aria-label={t("insightsToc")} className="ep-toc">
            <p className="ep-mono">({t("insightsToc")})</p>
            <ol>
              {toc.map((h, k) => (
                <li key={h.id}>
                  <span className="ep-mono">{String(k + 1).padStart(2, "0")}</span>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <InsightArticleBody content={bodyContent} />
        <InsightArticleCta article={article} />
        {related.length > 0 && (
          <div className="ep-rel">
            <h2 className="ep-h2 ep-rel-h">{t("insightsRelatedHeading")}</h2>
            <ul className="ep-rows">
              {related.map((r) => (
                <li key={r.slug} className="ep-rel-row">
                  <Link href={`/insights/${r.slug}`}>{t(r.titleKey)}</Link>
                  <span className="ep-mono">{t("insightsMinRead", { min: r.readMin })}</span>
                </li>
              ))}
            </ul>
            <Link href={article.servicePath} className="ep-quiet ep-rel-more">
              {t("insightsViewCategoryServices", { category: t(article.categoryKey) })}
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}
