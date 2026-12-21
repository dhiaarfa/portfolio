"use client"

import { CountUpText } from "@/components/count-up-text"
import Image from "next/image"
import { PhotoProvider, PhotoView } from "react-photo-view"
import "react-photo-view/dist/react-photo-view.css"
import { useLanguage } from "@/components/language-provider"

const METRICS = [
  { value: "97", labelKey: "metricDaysLabel", subKey: "metricDaysSub" },
  { value: "5", labelKey: "metricSprintsLabel", subKey: "metricSprintsSub" },
  { value: "109", labelKey: "metricTestsLabel", subKey: "metricTestsSub" },
  { value: "11", labelKey: "metricAiFeaturesLabel", subKey: "metricAiFeaturesSub" },
  { value: "10", labelKey: "metricDbTablesLabel", sub: "PostgreSQL" },
  { value: "<50ms", labelKey: "metricMatchingLabel", subKey: "metricMatchingSub" },
]

const MODULES = [
  { titleKey: "moduleCvEditorTitle", descKey: "moduleCvEditorDesc", image: "/images/projects/digimytch/dashboard.png" },
  { titleKey: "moduleJobMatchingTitle", descKey: "moduleJobMatchingDesc", image: "/images/projects/digimytch/analyze-offer.png" },
  { titleKey: "moduleTrainingCatalogTitle", descKey: "moduleTrainingCatalogDesc", image: "/images/projects/digimytch/formations.png" },
  { titleKey: "moduleAppKanbanTitle", descKey: "moduleAppKanbanDesc", image: "/images/projects/digimytch/kanban.png" },
  { titleKey: "moduleInterviewSimTitle", descKey: "moduleInterviewSimDesc", image: "/images/projects/digimytch/offers-scored.png" },
]

const SPRINTS = [
  { n: "0", labelKey: "sprint0Label", datesKey: "sprint0Dates", deliverableKey: "sprint0Deliverable" },
  { n: "1", labelKey: "sprint1Label", datesKey: "sprint1Dates", deliverableKey: "sprint1Deliverable" },
  { n: "2", labelKey: "sprint2Label", datesKey: "sprint2Dates", deliverableKey: "sprint2Deliverable" },
  { n: "3", labelKey: "sprint3Label", datesKey: "sprint3Dates", deliverableKey: "sprint3Deliverable" },
  { n: "4", labelKey: "sprint4Label", datesKey: "sprint4Dates", deliverableKey: "sprint4Deliverable" },
  { n: "5", labelKey: "sprint5Label", datesKey: "sprint5Dates", deliverableKey: "sprint5Deliverable" },
]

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

const ARCH = [
  { layerKey: "archPresentationLayer", stack: "Next.js 15 · React 19 · Tailwind", noteKey: "archPresentationNote" },
  { layerKey: "archBusinessLayer", stack: "Server Actions · Zod DTOs", noteKey: "archBusinessNote" },
  { layerKey: "archDataLayer", stack: "Supabase · OpenRouter · Vercel AI SDK", noteKey: "archDataNote" },
]

function Cell({ value, t }: { value: boolean | string; t: (key: string) => string }) {
  if (value === true) return <span className="ew-yes" role="img" aria-label={t("devVisualsYesAria")} />
  if (value === "partial") return <span className="ew-part">{t("devVisualsPartial")}</span>
  return <span className="ew-no" aria-hidden>·</span>
}

const pad = (n: number) => String(n).padStart(2, "0")

export default function DevCaseStudyVisuals({ slug }: { slug: string }) {
  const { t } = useLanguage()
  if (slug !== "digimytch") return null

  return (
    <PhotoProvider>
      <div className="ew-dev">
        {/* Key metrics: the home's dark numbers band */}
        <section className="ew-band" aria-label={t("devVisualsAtAGlance")}>
          <p className="ew-mono ew-band-l">{t("devVisualsAtAGlance")}</p>
          <div className="ew-band-g">
            {METRICS.map(({ value, labelKey, subKey, sub }) => (
              <div key={labelKey}>
                <p className="ew-bn"><bdi><CountUpText text={value} /></bdi></p>
                <p className="ew-bl">{t(labelKey)}</p>
                <p className="ew-bs">{subKey ? t(subKey) : sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Five modules */}
        <section className="ew-row">
          <p className="ew-mono ew-lab">{t("devVisualsPlatformModules")}</p>
          <div className="ew-text">
            <h3 className="ew-h3 ew-h3-lg">{t("devVisualsFiveModulesHeading")}</h3>
          </div>
          <ol className="ew-mods">
            {MODULES.map(({ titleKey, descKey, image }, i) => (
              <li key={titleKey} className="ew-mod">
                <PhotoView src={image}>
                  <div className="ew-mod-img">
                    <Image src={image} alt={t(titleKey)} fill className="object-cover object-top" sizes="(max-width: 760px) 90vw, 340px" />
                  </div>
                </PhotoView>
                <p className="ew-mod-t">{t(titleKey)}</p>
                <p className="ew-mod-d">{t(descKey)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Sprint timeline */}
        <section className="ew-row">
          <p className="ew-mono ew-lab">{t("devVisualsDelivery")}</p>
          <div className="ew-text ew-wide">
            <h3 className="ew-h3 ew-h3-lg">{t("devVisualsScrumHeading")}</h3>
            <ol className="ew-sprints">
              {SPRINTS.map((s) => (
                <li key={s.n}>
                  <span className="ew-sn" dir="ltr">S{s.n}</span>
                  <span className="ew-sm">
                    <b>{t(s.labelKey)}</b>
                    <span>{t(s.datesKey)}</span>
                  </span>
                  <span className="ew-sd">{t(s.deliverableKey)}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Competitive comparison */}
        <section className="ew-row">
          <p className="ew-mono ew-lab">{t("devVisualsMarketPositioning")}</p>
          <div className="ew-text ew-wide">
            <h3 className="ew-h3 ew-h3-lg">{t("devVisualsBuiltForTunisia")}</h3>
            <div className="ew-table ew-cmp">
              <table>
                <thead>
                  <tr>
                    <th>{t("devVisualsFeature")}</th>
                    <th className="ew-hub">DigiMyTech</th>
                    <th>Jobscan</th>
                    <th>Rezi.ai</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((row) => (
                    <tr key={row.featureKey}>
                      <td>{t(row.featureKey)}</td>
                      <td className="ew-c"><Cell value={row.hub} t={t} /></td>
                      <td className="ew-c"><Cell value={row.jobscan} t={t} /></td>
                      <td className="ew-c"><Cell value={row.rezi} t={t} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Architecture strip */}
        <section className="ew-row">
          <p className="ew-mono ew-lab">{t("devVisualsArchitecture")}</p>
          <div className="ew-arch">
            {ARCH.map((item) => (
              <div key={item.layerKey}>
                <p className="ew-mono">{t(item.layerKey)}</p>
                <p className="ew-arch-s"><bdi>{item.stack}</bdi></p>
                <p className="ew-arch-n">{t(item.noteKey)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PhotoProvider>
  )
}
