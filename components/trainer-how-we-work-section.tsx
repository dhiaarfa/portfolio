"use client"

import Image from "next/image"
import { trainingHowWeWork } from "@/lib/trainer"
import { useLanguage } from "@/components/language-provider"

/** How we work (Dec 2026 look E): the keynote photo as a print beside the
 * four steps as a numbered list with hairlines. */
export default function TrainerHowWeWorkSection() {
  const { language, t } = useLanguage()
  const lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"

  return (
    <section id="trainer-process" className="et-wrap et-sec">
      {/* The named method (Oct 2026), shared with /designer. */}
      <p className="et-mono">{t("methodName")}</p>
      <h2 className="et-h2">
        <b>{lang === "fr" ? "Comment nous travaillons ensemble" : lang === "ar" ? "كيف نعمل معاً" : "How we work together"}</b>
      </h2>
      <div className="et-how">
        <figure className="et-print">
          <span className="et-ph">
            <Image
              src="/images/trainer/moment-keynote.jpg"
              alt="Dhia speaking with a microphone in front of zellige tilework"
              fill
              className="object-[55%_10%]"
              sizes="(max-width: 1000px) 340px, 380px"
            />
          </span>
        </figure>
        <ol className="et-steps">
          {trainingHowWeWork.map((step) => {
            const title = lang === "fr" ? step.titleFr : lang === "ar" ? step.titleAr : step.titleEn
            const desc = lang === "fr" ? step.descFr : lang === "ar" ? step.descAr : step.descEn
            return (
              <li key={step.step}>
                <span className="et-num" aria-hidden>({String(step.step).padStart(2, "0")})</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
