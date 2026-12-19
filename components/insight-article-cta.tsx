"use client"

import { Link } from "@/components/locale-link"
import type { InsightArticleMeta } from "@/lib/insights"
import { siteConfig } from "@/lib/site-config"
import { useLanguage } from "@/components/language-provider"

const ctaKeys: Record<
  InsightArticleMeta["category"],
  { text: string; href: string }
> = {
  Design: { text: "insightsCtaDesign", href: "/designer" },
  Training: { text: "insightsCtaTraining", href: "/trainer" },
  Development: { text: "insightsCtaDev", href: "/developer" },
}

export function InsightArticleCta({ article }: { article: InsightArticleMeta }) {
  const { t } = useLanguage()
  const cta = ctaKeys[article.category]

  return (
    <aside className="ep-cta">
      <div>
        <p className="ep-cta-h">{t(cta.text)}</p>
        <p className="ep-cardp">{t("insightsCtaSub")}</p>
      </div>
      <div className="he-btns">
        <Link href={cta.href} className="he-pill">
          {t("insightsCtaBtn")}
        </Link>
        <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-pill he-ghost">
          {t("bookFreeConsultation")}
        </a>
      </div>
    </aside>
  )
}
