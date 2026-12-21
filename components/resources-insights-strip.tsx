"use client"

import { Link } from "@/components/locale-link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, Download } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { publishedInsightArticles, type InsightCategory } from "@/lib/insights"
import { publishedFreebies } from "@/lib/freebies"
import { freebieText } from "@/lib/freebie-i18n"

type Focus = "design" | "training" | "development" | "all"

const categoryMap: Record<Exclude<Focus, "all">, InsightCategory> = {
  design: "Design",
  training: "Training",
  development: "Development",
}

const freebieCategoryMap: Record<Exclude<Focus, "all">, "design" | "training"> = {
  design: "design",
  training: "training",
  development: "design",
}

type Props = {
  focus?: Focus
  className?: string
}

export default function ResourcesInsightsStrip({ focus = "all", className = "" }: Props) {
  const { t } = useLanguage()

  const articles = publishedInsightArticles()
    .filter((a) => (focus === "all" ? true : a.category === categoryMap[focus]))
    .slice(0, 3)

  const freebies = publishedFreebies()
    .filter((f) => {
      if (focus === "all") return true
      if (focus === "development") return f.category === "design"
      return f.category === freebieCategoryMap[focus]
    })
    .slice(0, 2)

  if (articles.length === 0 && freebies.length === 0) return null

  return (
    <section className={`es-wrap es-sec es-res ${className}`}>
      <div className="es-res-head">
        <div>
          <p className="es-mono">{t("resourcesStripEyebrow")}</p>
          <h2 className="es-h2"><b>{t("resourcesStripTitle")}</b></h2>
        </div>
        <div className="es-res-all">
          <Link href="/insights">
            <span>{t("resourcesStripAllArticles")}</span> <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden />
          </Link>
          <Link href="/freebies">
            <span>{t("resourcesStripAllFreebies")}</span> <Download className="w-3.5 h-3.5" aria-hidden />
          </Link>
        </div>
      </div>

      {/* One white card, two hairline lists side by side: articles and
          freebies are content types, not a discipline, so no colour. */}
      <div className="es-res-card">
        <div className="es-res-col">
          <p className="es-mono">{t("insights.title")}</p>
          <ul>
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="es-res-item es-res-art">
                  <span className="es-res-thumb">
                    <Image src={a.thumbnail} alt="" fill sizes="112px" className="object-cover" loading="lazy" />
                  </span>
                  <span className="es-res-txt">
                    <span className="es-res-t">{t(a.titleKey)}</span>
                    <span className="es-res-d">{t(a.excerptKey)}</span>
                  </span>
                  <ArrowUpRight className="es-res-ic w-4 h-4 rtl:-scale-x-100" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="es-res-col">
          <p className="es-mono">{t("freebies.title")}</p>
          <ul>
            {freebies.map((f) => (
              <li key={f.id}>
                <Link href={`/freebies?category=${f.category}`} className="es-res-item">
                  <span>
                    <span className="es-res-t">{freebieText(f, "title", t)}</span>
                    <span className="es-res-d">
                      {freebieText(f, "format", t)} · {freebieText(f, "benefit", t)}
                    </span>
                  </span>
                  <Download className="es-res-ic w-4 h-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
