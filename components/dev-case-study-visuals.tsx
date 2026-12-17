"use client"

import { useLanguage } from "@/components/language-provider"

const COMPARE = [
  { featureKey: "compareFrenchInterface", hub: true, jobscan: false, rezi: true },
  { featureKey: "compareMatchingScore", hub: true, jobscan: true, rezi: false },
  { featureKey: "compareTrainingRecs", hub: true, jobscan: false, rezi: false },
  { featureKey: "moduleAppKanbanTitle", hub: true, jobscan: false, rezi: "partial" },
  { featureKey: "compareTunisiaFit", hub: true, jobscan: false, rezi: false },
  { featureKey: "compareAiInterviewSim", hub: true, jobscan: false, rezi: false },
  { featureKey: "compareExplainableAlgo", hub: true, jobscan: false, rezi: false },
  { featureKey: "compareFreeForCandidates", hub: true, jobscan: "partial", rezi: true },
]

const ANSWERS = { en: { yes: "Yes", no: "No" }, fr: { yes: "Oui", no: "Non" }, ar: { yes: "نعم", no: "لا" } } as const

/** How DigiMyTech compares with two CV tools. The rest of the project (modules,
 *  sprints, stack, tests) is told once, in the story above. */
export default function DevCaseStudyVisuals({ slug }: { slug: string }) {
  const { t, language } = useLanguage()
  if (slug !== "digimytch") return null
  const word = (v: boolean | string) => (v === "partial" ? t("devVisualsPartial") : v ? ANSWERS[language].yes : ANSWERS[language].no)
  return (
    <section aria-labelledby="compare-heading" className="wrap pb-[clamp(72px,9.5vw,144px)]">
      <h2 id="compare-heading" className="mb-8">{t("devVisualsBuiltForTunisia")}</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-start">
          <thead>
            <tr className="border-b border-foreground">
              <th className="py-3 pe-5 text-start font-semibold">{t("devVisualsFeature")}</th>
              {["DigiMyTech", "Jobscan", "Rezi.ai"].map((n) => <th key={n} className="py-3 pe-5 text-start font-semibold">{n}</th>)}
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((row) => (
              <tr key={row.featureKey} className="border-b border-border">
                <td className="py-3 pe-5">{t(row.featureKey)}</td>
                <td className="py-3 pe-5 font-semibold">{word(row.hub)}</td>
                <td className="py-3 pe-5 text-muted-foreground">{word(row.jobscan)}</td>
                <td className="py-3 pe-5 text-muted-foreground">{word(row.rezi)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
