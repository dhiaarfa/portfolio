"use client"

import { MarkLast, type MarkKind } from "@/components/scribble"
import { CountUpText } from "@/components/count-up-text"
import { useLanguage } from "@/components/language-provider"

/** Look E headings: the first part in ink, the rest in grey. Splits after
 *  the first comma (Latin or Arabic) or, failing that, at the middle word.
 *  Only styling: the sentence is printed exactly as written. */
export function SplitHeading({ text, mark }: { text: string; mark?: MarkKind }) {
  const m = text.match(/^(.+?[,،:])\s+(.+)$/)
  let a = text
  let b = ""
  if (m) {
    a = m[1]
    b = m[2]
  } else {
    const w = text.split(" ")
    if (w.length > 2) {
      let k = Math.ceil(w.length / 2)
      // keep "&", "and", "et", "و" with the words that follow them
      if (/^(&|and|et|و)$/i.test(w[k - 1]) && k > 1) k -= 1
      a = w.slice(0, k).join(" ")
      b = w.slice(k).join(" ")
    }
  }
  return (
    <>
      <b>{mark ? <MarkLast text={a} v={mark} /> : a}</b>
      {b && <> {b}</>}
    </>
  )
}

// Look E (Dec 2026): skills as a numbered editorial list and the four
// roles as a dark numbers band like the home's, instead of icon-in-circle
// cards on a green wash. Same copy and i18n keys as before.
const experiences: {
  roleKey: string
  company?: string
  yearKey?: string
  year?: string
  metricValueKey?: string
  metricValue?: string
  metricLabelKey: string
  descKey: string
}[] = [
  {
    roleKey: "expMktMgrSperanzaRole",
    company: "Speranza Café & Resto",
    year: "2025",
    metricValue: "+40%",
    metricLabelKey: "expMktMgrSperanzaMetricLabel",
    descKey: "expMktMgrSperanzaDesc",
  },
  {
    roleKey: "expMktMgrCritRole",
    company: "CRIT Tunisie",
    year: "2025",
    metricValue: "+80%",
    metricLabelKey: "expMktMgrCritMetricLabel",
    descKey: "expMktMgrCritDesc",
  },
  {
    roleKey: "expFreelanceRole",
    yearKey: "expFreelanceYear",
    metricValue: "20+",
    metricLabelKey: "expFreelanceMetricLabel",
    descKey: "expFreelanceDesc",
  },
  {
    roleKey: "expAiesecRole",
    company: "AIESEC Tunisia",
    year: "2022–2024",
    metricValueKey: "expAiesecMetricValue",
    metricLabelKey: "expAiesecMetricLabel",
    descKey: "expAiesecDesc",
  },
]

const skills = [
  "skillBranding",
  "skillSocialMedia",
  "skillContentStrategy",
  "skillAdobeSuite",
  "skillMetaBusiness",
  "skillCopywriting",
  "skillUiUxCollab",
  "skillMotionDesign",
  "skillPromptEngineering",
  "skillVoiceOver",
]

export default function MarketingSection() {
  const { t } = useLanguage()
  return (
    <section id="marketing" className="ed-wrap ed-sec ed-mkt">
      <div className="ed-mkt-head">
        <div>
          <p className="ed-mono">{t("marketingLabel")}</p>
          <h2 className="ed-h2"><SplitHeading text={t("marketingHeading")} /></h2>
        </div>
        <p className="ed-lede">{t("marketingIntro")}</p>
      </div>

      <ol className="ed-skills">
        {skills.map((key, i) => (
          <li key={key}>
            <span className="ed-num" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
            {t(key)}
          </li>
        ))}
      </ol>

      <div className="ed-band">
        {experiences.map((exp) => (
          <div key={exp.roleKey} className="ed-band-cell">
            <p className="ed-band-n">{exp.metricValueKey ? t(exp.metricValueKey) : <span dir="ltr"><CountUpText text={exp.metricValue ?? ""} /></span>}</p>
            <p className="ed-band-l">{t(exp.metricLabelKey)}</p>
            <h3 className="ed-band-r">{t(exp.roleKey)}</h3>
            {exp.company && <p className="ed-band-c">{exp.company}</p>}
            <p className="ed-band-d">{t(exp.descKey)}</p>
            <p className="ed-band-y">{exp.yearKey ? t(exp.yearKey) : exp.year}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
