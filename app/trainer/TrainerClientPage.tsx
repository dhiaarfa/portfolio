"use client"

/**
 * /trainer in look E (Dec 2026): light hero with Mohamed's facilitation
 * photo as a printed polaroid and his things floating around it, then the
 * page's own sections restyled as editorial rows (see app/styles/e-trainer.css).
 * Every sentence is the live page's copy; only the layout changed.
 */

import Image from "next/image"
import { Link } from "@/components/locale-link"
import { ArrowRight, Calendar, Gift } from "lucide-react"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import TrainingMethodologySection from "@/components/training-methodology-section"
import CertificationsSection from "@/components/certifications-section"
import ClientLogosStrip from "@/components/client-logos-strip"
import TrainerOffersSection from "@/components/trainer-offers-section"
import TrainerHowWeWorkSection from "@/components/trainer-how-we-work-section"
import ResourcesInsightsStrip from "@/components/resources-insights-strip"
import TrainerImpactMap from "@/components/trainer-impact-map"
import { useLanguage } from "@/components/language-provider"
import { siteConfig } from "@/lib/site-config"
import { formatStat, trainingMilestones } from "@/lib/profile"
import TrainerImpactWall from "@/components/trainer-impact-wall"
import SectionIndex from "@/components/section-index"
import TrainerProfileCard from "@/components/trainer-profile-card"
import TrackFaq from "@/components/track-faq"

const SECTION_INDEX = [
  { id: "trainer-impact", labelKey: "secImpact" },
  { id: "training-offers", labelKey: "secOffers" },
  { id: "trainer-process", labelKey: "secProcess" },
  { id: "journey", labelKey: "secJourney" },
  { id: "contact-form", labelKey: "secContact" },
]

// Objects around the photo: [file, x, y, rotation, width at 1440, phone x, phone y]
const OBJECTS = [
  ["headphones", "2%", "3%", "8deg", 150, "0%", "0%"],
  ["mic", "79%", "40%", "-10deg", 190, "72%", "36%"],
  ["clapper", "0%", "60%", "-6deg", 178, "0%", "62%"],
  ["football", "63%", "73%", "0deg", 116, "66%", "74%"],
] as const

const LEGEND: Record<string, string[]> = {
  en: ["Photo", "Headphones", "Microphone", "Clapper board", "Football"],
  fr: ["Photo", "Casque", "Micro", "Clap", "Ballon"],
  ar: ["صورة", "سمّاعات", "ميكروفون", "لوح التصوير", "كرة القدم"],
}

// One consistent portrait (the site's own icon photo) for every year, per
// Dhia's "just use my website icon photo portrait for all instead" request.
const PORTRAIT = "/images/photos/dhia-main.png"

export default function TrainerClientPage() {
  const { t, language } = useLanguage()
  const legend = LEGEND[language] ?? LEGEND.en

  // First part of the headline in ink, the rest after the last comma in grey.
  const headline = t("trainerHeroHeadline")
  const cut = Math.max(headline.lastIndexOf(","), headline.lastIndexOf("،"))
  const lead = cut > 0 ? headline.slice(0, cut + 1) : headline
  const rest = cut > 0 ? headline.slice(cut + 1) : ""

  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <SectionIndex items={SECTION_INDEX} />

      <main id="main-content" className="et w-full pt-0">
        {/* 1. Hero: who + outcome + CTAs, beside a printed photo on the desk */}
        <section className="et-wrap et-top" aria-labelledby="et-h1">
          <div>
            <p className="et-hi"><span className="et-dot" aria-hidden />{t("trainerHeroTitle")}</p>
            <h1 id="et-h1" className="et-h1">
              <b>{lead}</b>{rest && <span>{rest}</span>}
            </h1>
            <p className="et-sub"><b>{formatStat("participantsTrained")}</b> {t("trainerHeroSubtitleRest")}</p>
            <div className="et-btns">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="et-pill">
                <Calendar className="h-4 w-4" aria-hidden />
                {t("trainerBtnBookWorkshop")}
              </a>
              <Link href="/freebies?category=training" className="et-pill et-ghost">
                <Gift className="h-4 w-4" aria-hidden />
                {t("trainerBtnFreeResources")}
              </Link>
              <a href="#training-portfolio" className="et-pill et-ghost et-quiet">
                {t("trainerBtnViewPortfolio")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </a>
            </div>
          </div>

          <div className="et-desk">
            <span className="et-print et-p2" aria-hidden>
              <span className="et-ph">
                <Image src="/images/trainer/moment-workshop.jpg" alt="" fill sizes="(max-width: 760px) 38vw, 200px" className="object-[50%_20%]" />
              </span>
            </span>
            <figure className="et-print et-p1">
              <span className="et-tag" aria-hidden>(01)</span>
              <span className="et-ph">
                <Image
                  src="/images/photos/dhia-facilitating-board.jpg"
                  alt="Mohamed Dhia facilitating a training session in front of flip-chart notes"
                  fill
                  priority
                  sizes="(max-width: 760px) 64vw, (max-width: 1000px) 400px, 340px"
                  className="object-[50%_25%]"
                />
              </span>
            </figure>
            {OBJECTS.map(([src, x, y, r, w, mx, my], i) => (
              <span key={src} aria-hidden>
                <Image
                  className="et-obj"
                  src={`/img/e/${src}.webp`}
                  alt=""
                  width={640}
                  height={640}
                  sizes="190px"
                  style={{ ["--x" as string]: x, ["--y" as string]: y, ["--mx" as string]: mx, ["--my" as string]: my, ["--w" as string]: w, ["--i" as string]: i, rotate: r }}
                />
                <span className="et-tag" style={{ ["--x" as string]: x, top: `calc(${y} - 18px)` }}>(0{i + 2})</span>
              </span>
            ))}
            <p className="et-legend" aria-hidden>{legend.map((l, i) => `(0${i + 1}) ${l}`).join(" / ")}</p>
          </div>
        </section>

        {/* 2. Trusted by */}
        <ClientLogosStrip />

        {/* 3. Profile at a glance */}
        <TrainerProfileCard />

        {/* 4. Measurable results: dark numbers band + prints from the work */}
        <TrainerImpactWall />

        {/* 4.5. Where it happened */}
        <TrainerImpactMap />

        {/* 5. Bookable offers */}
        <TrainerOffersSection />

        {/* 6. How we work */}
        <TrainerHowWeWorkSection />

        {/* The full method stays one tap away instead of open by default. */}
        <details className="fold et-fold w-full">
          <summary className="fold-sum">
            {language === "fr" ? "La méthode derrière chaque session" : language === "ar" ? "المنهجية وراء كل جلسة" : "The method behind every session"}
          </summary>
          <TrainingMethodologySection />
        </details>

        {/* 9. Journey + In Action */}
        <section id="journey" className="et-wrap et-sec">
          <p className="et-mono">{t("myTrainingJourney")}</p>
          <div className="et-head">
            <h2 className="et-h2"><b>{t("evolutionAsEducator")}</b></h2>
            <p className="et-lede">{t("trainerJourneyIntro")}</p>
          </div>

          <div className="et-action">
            <figure className="et-print">
              <span className="et-ph">
                <Image
                  src="/images/photos/dhia-trainer-hero.png"
                  alt="Dhia facilitating a youth training workshop"
                  fill
                  sizes="(max-width: 1000px) 90vw, 460px"
                  className="object-[50%_30%]"
                />
              </span>
            </figure>
            <div>
              <h3>{t("trainerInActionTitle")}</h3>
              <p>{t("trainerInActionDesc")}</p>
              <div className="et-chips">
                <span>{t("tagInteractiveSessions")}</span>
                <span>{t("tagYouthDevelopment")}</span>
                <span>{t("tagLeadershipTraining")}</span>
              </div>
            </div>
          </div>

          <ol className="et-years">
            {trainingMilestones.map((m) => (
              <li key={m.year}>
                <span className="et-yr" dir="ltr">{m.year}</span>
                <span className="et-face" aria-hidden>
                  <Image src={PORTRAIT} alt="" fill sizes="40px" className="object-cover" />
                </span>
                <div>
                  <h4>{t(m.titleKey)}</h4>
                  <p>{t(m.descKey, m.params)}</p>
                </div>
                <span className="et-stat">{t(m.statsKey, m.params)}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 10. Credentials + case studies */}
        <CertificationsSection />

        <ResourcesInsightsStrip focus="training" className="bg-section-tint" />

        <TrackFaq track="training" />

        <section id="contact-form" className="et-wrap">
          <div className="et-contact">
            <p className="et-mono">{t("requestTraining")}</p>
            <h2 className="et-h2"><b>{t("readyToTransformLearning")}</b></h2>
            <p className="et-lede">{t("requestTrainingDesc")}</p>
            <div className="et-btns">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="et-pill">
                <Calendar className="h-4 w-4" aria-hidden />
                {t("trainerBookCalendly")}
              </a>
            </div>
            <div className="et-contact-form">
              <ContactForm defaultService="training" />
            </div>
          </div>
        </section>
      </main>

      <Footer variant="training" />
    </div>
  )
}
