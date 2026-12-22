"use client"

import type React from "react"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteConfig } from "@/lib/site-config"

// Nov 2026 audit: was three icon-topped cards numbered 01/02/03, the most
// recognisable template block on the page. Same three steps, now a plain
// ordered list: the content is a sequence, so it reads as one.
const STEPS = [
  { titleKey: "homeHowWeWorkStep1Title", descKey: "homeHowWeWorkStep1Desc" },
  { titleKey: "homeHowWeWorkStep2Title", descKey: "homeHowWeWorkStep2Desc" },
  { titleKey: "homeHowWeWorkStep3Title", descKey: "homeHowWeWorkStep3Desc" },
] as const

export default function HowWeWorkSection() {
  const { t } = useLanguage()

  return (
    <section className="hw-sec px-4">
      <div className="hw-in max-w-5xl mx-auto">
        <div className="hw-head">
          <h2 className="hw-h">{t("homeHowWeWorkTitle")}</h2>
          <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-explore">
            <span>{t("bookFreeConsultation")}</span>
            <i aria-hidden><ArrowRight className="w-4 h-4 rtl:rotate-180" /></i>
          </a>
        </div>
        <ol className="hw-track">
          {STEPS.map(({ titleKey, descKey }, i) => (
            <li key={titleKey} style={{ ["--i" as string]: i } as React.CSSProperties}>
              <span className="hw-node" aria-hidden><i /></span>
              <span className="hw-t">{t(titleKey)}</span>
              <span className="hw-d">{t(descKey)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
