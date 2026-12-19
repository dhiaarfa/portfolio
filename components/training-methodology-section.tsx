'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

// ─── Data ─────────────────────────────────────────────────────────────────
// title/subtitle/description/quote are translation keys (see lib/translations.ts) --
// this whole section used to be hardcoded English with no useLanguage import at all.

// Charte-graphique pass (Oct 2026): each pillar used to get its own hue
// (amber/green/purple/blue/rose/teal) plus a faint full-bleed event photo
// behind the text -- both retired. Every pillar now shares one icon
// treatment (bg-accent-gradient) and one accent color; the photo watermark
// is gone (it read as clutter, not texture) in favor of the same
// dot-grid surface used across the rest of the site.
const pillars = [
  {
    number: '01',
    titleKey: 'pillarTnaTitle',
    subtitleKey: 'pillarTnaSubtitle',
    descKey: 'pillarTnaDesc',
    quoteKey: 'pillarTnaQuote',
  },
  {
    number: '02',
    titleKey: 'pillarKolbTitle',
    subtitleKey: 'pillarKolbSubtitle',
    descKey: 'pillarKolbDesc',
    quoteKey: 'pillarKolbQuote',
  },
  {
    number: '03',
    titleKey: 'pillar4matTitle',
    subtitleKey: 'pillar4matSubtitle',
    descKey: 'pillar4matDesc',
    quoteKey: 'pillar4matQuote',
  },
  {
    number: '04',
    titleKey: 'pillarGroupTitle',
    subtitleKey: 'pillarGroupSubtitle',
    descKey: 'pillarGroupDesc',
    quoteKey: 'pillarGroupQuote',
  },
  {
    number: '05',
    titleKey: 'pillarTotTitle',
    subtitleKey: 'pillarTotSubtitle',
    descKey: 'pillarTotDesc',
    quoteKey: 'pillarTotQuote',
  },
  {
    number: '06',
    titleKey: 'pillarNfeTitle',
    subtitleKey: 'pillarNfeSubtitle',
    descKey: 'pillarNfeDesc',
    quoteKey: 'pillarNfeQuote',
  },
]

// Charte-graphique pass (Oct 2026): a different hue per framework card
// (green/purple/amber/blue) retired for the same reason as above -- one
// shared green accent, varied only by border opacity so the four cards
// still read as distinct tiles.
const frameworks = [
  {
    nameKey: 'frameworkKolbName',
    year: '1984',
    descKey: 'frameworkKolbDesc',
  },
  {
    nameKey: 'framework4matName',
    year: '1979',
    descKey: 'framework4matDesc',
  },
  {
    nameKey: 'frameworkDeweyName',
    year: '1933',
    descKey: 'frameworkDeweyDesc',
  },
  {
    nameKey: 'frameworkNfeName',
    year: 'Council of Europe',
    descKey: 'frameworkNfeDesc',
  },
]

// ─── Component ─────────────────────────────────────────────────────────────

export default function TrainingMethodologySection() {
  const { t, language } = useLanguage()
  // Each pillar card starts collapsed, showing only the title/subtitle and a
  // 2-line description clamp -- the full description + pull quote reveal
  // when the visitor clicks the arrow. Keeps the section from reading as a
  // wall of text while still making the full methodology available.
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({})
  const toggle = (key: string) => setOpenCards((prev) => ({ ...prev, [key]: !prev[key] }))

  const phases = [
    { step: '01', phaseKey: 'kolbPhase1Title', descKey: 'kolbPhase1Desc', exampleKey: 'kolbPhase1Example' },
    { step: '02', phaseKey: 'kolbPhase2Title', descKey: 'kolbPhase2Desc', exampleKey: 'kolbPhase2Example' },
    { step: '03', phaseKey: 'kolbPhase3Title', descKey: 'kolbPhase3Desc', exampleKey: 'kolbPhase3Example' },
    { step: '04', phaseKey: 'kolbPhase4Title', descKey: 'kolbPhase4Desc', exampleKey: 'kolbPhase4Example' },
  ]

  return (
    <section className="et-wrap et-meth">
      {/* Header */}
      <p className="et-mono">{t("methodologyKicker")}</p>
      <div className="et-head">
        <h2 className="et-h2">
          <b>{t("methodologyHeading1")}</b> {t("methodologyHeading2")}
        </h2>
        <p className="et-lede">{t("methodologyIntro")}</p>
      </div>

      {/* 6 pillars as numbered rows; full text + quote on expand */}
      <div className="et-pillars">
        {pillars.map((pillar) => {
          const isOpen = !!openCards[pillar.number]
          return (
            <div key={pillar.number} className="et-pillar">
              <div className="et-pillar-top">
                <span className="et-num">({pillar.number})</span>
                <div className="min-w-0">
                  <h3>{t(pillar.titleKey)}</h3>
                  <span className="et-mono">{t(pillar.subtitleKey)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(pillar.number)}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? t("pillarShowLess") : t("pillarReadMore")}
                  className="et-toggle"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
              </div>
              <p className={`et-desc ${isOpen ? "" : "line-clamp-2"}`}>{t(pillar.descKey)}</p>
              {isOpen && <p className="et-quote">{t(pillar.quoteKey)}</p>}
            </div>
          )
        })}
      </div>

      {/* Kolb cycle as a dark band of four phases */}
      <div className="et-kolb">
        <p className="et-mono">{t("kolbDiagramKicker")}</p>
        <h3 className="et-kolb-h">{t("kolbDiagramHeading")}</h3>
        <ol className="et-phases">
          {phases.map((phase) => (
            <li key={phase.step}>
              <span className="et-step" aria-hidden>({phase.step})</span>
              <h4>{t(phase.phaseKey)}</h4>
              <p>{t(phase.descKey)}</p>
              <span className="et-mono">{t("kolbRealExampleLabel")}</span>
              <p className="et-ex">{t(phase.exampleKey)}</p>
            </li>
          ))}
        </ol>
        <p className="et-note">↺ {t("kolbCycleRepeatsNote")}</p>
      </div>

      {/* Theoretical frameworks */}
      <div className="et-sec" style={{ paddingBottom: 0 }}>
        <p className="et-mono">{t("foundationsKicker")}</p>
        <div className="et-head">
          <h3 className="et-h2"><b>{t("foundationsHeading")}</b></h3>
          <p className="et-lede">{t("foundationsIntro")}</p>
        </div>
        <div className="et-fw">
          {frameworks.map((fw) => (
            <div key={fw.nameKey}>
              <span className="et-mono">
                {fw.year === 'Council of Europe' && language !== 'en' ? (language === 'fr' ? "Conseil de l'Europe" : 'مجلس أوروبا') : fw.year}
              </span>
              <h4>{t(fw.nameKey)}</h4>
              <p>{t(fw.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
