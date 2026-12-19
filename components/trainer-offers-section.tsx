"use client"

import { ArrowRight, Calendar } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { requestQuote } from "@/lib/contact-interest"
import { publishedTrainingOffers } from "@/lib/trainer"
import { siteConfig } from "@/lib/site-config"

/** Bookable offers as editorial rows (Dec 2026 look E): mono number, what
 * it is and who it's for, what's included, the outcome and the price. */
export default function TrainerOffersSection() {
  const { language } = useLanguage()
  const lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const offers = publishedTrainingOffers()

  return (
    <section id="training-offers" className="et-wrap et-sec">
      <p className="et-mono">
        {lang === "fr" ? "Offres réservables" : lang === "ar" ? "عروض قابلة للحجز" : "Bookable offers"}
      </p>
      <div className="et-head">
        <h2 className="et-h2">
          <b>{lang === "fr" ? "Ce que vous pouvez réserver" : lang === "ar" ? "ما يمكنك حجزه" : "What you can book"}</b>
        </h2>
        <p className="et-lede">
          {lang === "fr"
            ? "Format, public, livrables et résultat attendu. Chaque offre inclut une analyse des besoins."
            : lang === "ar"
            ? "الصيغة، الجمهور، المخرجات والنتيجة المتوقعة. كل عرض يتضمن تحليل احتياجات."
            : "Format, audience, deliverables, and expected outcome. Every offer includes a needs analysis."}
        </p>
      </div>

      <div className="et-rows">
        {offers.map((offer, i) => {
          const name = lang === "fr" ? offer.nameFr : lang === "ar" ? offer.nameAr : offer.nameEn
          const forWho = lang === "fr" ? offer.forFr : lang === "ar" ? offer.forAr : offer.forEn
          const format = lang === "fr" ? offer.formatFr : lang === "ar" ? offer.formatAr : offer.formatEn
          const includes = lang === "fr" ? offer.includesFr : lang === "ar" ? offer.includesAr : offer.includesEn
          const outcome = lang === "fr" ? offer.outcomeFr : lang === "ar" ? offer.outcomeAr : offer.outcomeEn
          const pricing = lang === "fr" ? offer.pricingFr : lang === "ar" ? offer.pricingAr : offer.pricingEn

          return (
            <article key={offer.id} className="et-row">
              <span className="et-num" aria-hidden>({String(i + 1).padStart(2, "0")})</span>
              <div>
                <h3>{name}</h3>
                <p className="et-for">
                  {lang === "fr" ? "Pour :" : lang === "ar" ? "لـ:" : "For:"} {forWho}
                </p>
                <span className="et-mono">{format}</span>
              </div>
              <ul className="et-inc">
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div>
                <p className="et-outcome">{outcome}</p>
                <p className="et-price">{pricing}</p>
                <div className="et-btns">
                  <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="et-pill">
                    {lang === "fr" ? "Réserver un appel" : lang === "ar" ? "احجز مكالمة" : "Book a call"}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                  </a>
                  <a href="#contact-form" onClick={() => requestQuote(offer.priceId)} className="et-pill et-ghost">
                    {lang === "fr" ? "Demander un devis" : lang === "ar" ? "اطلب عرض سعر" : "Get a quote"}
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="et-card et-custom">
        <div>
          <h3>{lang === "fr" ? "Programme sur mesure" : lang === "ar" ? "برنامج مخصص" : "Custom program"}</h3>
          <p>
            {lang === "fr"
              ? "Mix d'ateliers, TOT ou facilitation pour votre organisation."
              : lang === "ar"
              ? "مزيج من ورش العمل أو TOT أو التيسير لمنظمتك."
              : "Mix of workshops, TOT, or facilitation tailored to your organization."}
          </p>
        </div>
        <a href="#contact-form" className="et-pill">
          <Calendar className="h-4 w-4" aria-hidden />
          {lang === "fr" ? "Discutons" : lang === "ar" ? "لنتحدث" : "Let's talk"}
        </a>
      </div>
    </section>
  )
}
