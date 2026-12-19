"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { publishedTrainingCaseStudies } from "@/lib/trainer"

export default function TrainerCaseStudiesSection() {
  const { language, t } = useLanguage()
  const lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const studies = publishedTrainingCaseStudies()

  const L = {
    brief: lang === "fr" ? "Brief :" : lang === "ar" ? "الموجز:" : "Brief:",
    delivered: lang === "fr" ? "Livré :" : lang === "ar" ? "ما قدمته:" : "Delivered:",
    outcome: lang === "fr" ? "Résultat :" : lang === "ar" ? "النتيجة:" : "Outcome:",
  }

  return (
    <section id="training-portfolio" className="et-cases">
      <h3 className="et-cases-h">
        {lang === "fr" ? "Études de cas internationales" : lang === "ar" ? "دراسات حالة دولية" : "International case studies"}
      </h3>
      <p className="et-lede">
        {lang === "fr"
          ? "Contexte, livrables et résultats mesurables, pas seulement des photos."
          : lang === "ar"
          ? "السياق والمخرجات والنتائج، وليس الصور فقط."
          : "Context, deliverables, and measurable outcomes, not just photos."}
      </p>

      {studies.map((study) => {
        const client = lang === "fr" ? study.clientFr : lang === "ar" ? study.clientAr : study.clientEn
        const brief = lang === "fr" ? study.briefFr : lang === "ar" ? study.briefAr : study.briefEn
        const delivered = lang === "fr" ? study.deliveredFr : lang === "ar" ? study.deliveredAr : study.deliveredEn
        const outcome = lang === "fr" ? study.outcomeFr : lang === "ar" ? study.outcomeAr : study.outcomeEn
        const quote = study.quoteEn ? (lang === "fr" ? study.quoteFr : lang === "ar" ? study.quoteAr : study.quoteEn) : null
        const quoteAuthor = study.quoteAuthorEn
          ? lang === "fr"
            ? study.quoteAuthorFr
            : lang === "ar"
            ? study.quoteAuthorAr
            : study.quoteAuthorEn
          : null

        return (
          <article key={study.id} className="et-case">
            <figure className="et-print">
              <span className="et-ph">
                <Image src={study.image} alt={t(study.titleKey)} fill sizes="(max-width: 1000px) 90vw, 440px" />
              </span>
            </figure>
            <div>
              <div className="et-case-who">
                {study.orgLogo && (
                  <span className="et-case-logo">
                    <Image src={study.orgLogo} alt="" fill sizes="40px" className={study.orgLogoBleed ? "object-cover" : "object-contain p-1"} />
                  </span>
                )}
                <div>
                  <h4>{t(study.titleKey)}</h4>
                  <p>{client}</p>
                </div>
              </div>
              <dl>
                <div><dt>{L.brief.replace(/\s*:$/, "")}</dt><dd>{brief}</dd></div>
                <div><dt>{L.delivered.replace(/\s*:$/, "")}</dt><dd>{delivered}</dd></div>
                <div><dt>{L.outcome.replace(/\s*:$/, "")}</dt><dd>{outcome}</dd></div>
              </dl>
              {quote && (
                <blockquote>
                  &ldquo;{quote}&rdquo;
                  {quoteAuthor && <footer>{quoteAuthor}</footer>}
                </blockquote>
              )}
            </div>
          </article>
        )
      })}
    </section>
  )
}
