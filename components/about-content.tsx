"use client"

import Image from "next/image"
import { LLink } from "@/components/l-link"
import { FaqRows } from "@/components/track-faq"
import { useLanguage } from "@/components/language-provider"
import { PERSON_NAME, PERSON_LONG_BIO, PERSON_FAQ } from "@/lib/identity"
import {
  aboutExperience,
  education,
  certifications,
  localizedExperience,
  localizedEducation,
  localizedCertification,
} from "@/lib/profile"
import { siteConfig } from "@/lib/site-config"

/**
 * /about (Oct 2026): the page that answers "who is Mohamed Dhia Arfa?" for
 * people, Google and AI assistants. All text comes from lib/identity.ts and
 * lib/profile.ts, so it always matches the rest of the site.
 */

type Lang = "en" | "fr" | "ar"

const UI: Record<Lang, Record<string, string>> = {
  en: {
    experience: "Experience",
    education: "Education",
    certs: "Certifications",
    faq: "Questions people ask",
    book: "Book a free 30-minute call",
    work: "See the work",
    library: "My film and documentary list",
    intro: "I work from Tunisia in Arabic, French and English: brand identities, the websites that carry them, and trainings for youth programmes.",
    photoAlt: "Dhia in a wine-red hoodie, smiling, beside a flip chart in a training room",
  },
  fr: {
    experience: "Expérience",
    education: "Formation",
    certs: "Certifications",
    faq: "Questions fréquentes",
    book: "Réserver un appel gratuit de 30 min",
    work: "Voir les projets",
    library: "Ma liste de films et documentaires",
    intro: "Je travaille depuis la Tunisie en arabe, en français et en anglais : des identités de marque, les sites qui les portent, et des formations pour les programmes jeunesse.",
    photoAlt: "Dhia souriant, en sweat bordeaux, à côté d'un paperboard dans une salle de formation",
  },
  ar: {
    experience: "الخبرة",
    education: "التعليم",
    certs: "الشهادات",
    faq: "أسئلة شائعة",
    book: "احجز مكالمة مجانية لمدة 30 دقيقة",
    work: "شاهد الأعمال",
    library: "قائمتي من الأفلام والوثائقيات",
    intro: "أعمل من تونس بالعربية والفرنسية والإنجليزية: هويات بصرية، والمواقع التي تحملها، وتدريبات لبرامج الشباب.",
    photoAlt: "ضياء مبتسماً بسترة عنابية بجانب لوح ورقي في قاعة تدريب",
  },
}

const NAME: Record<Lang, string> = { en: PERSON_NAME, fr: PERSON_NAME, ar: "محمد ضياء عرفة" }

export default function AboutContent() {
  const { language } = useLanguage()
  const lang: Lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const ui = UI[lang]

  return (
    <article>
      <header className="wrap page-top">
        <div className="grid12 items-end">
          <div className="lg:col-span-7 lg:pb-4">
            <h1 className="h-lg">{NAME[lang]}</h1>
            <p className="lead mt-6 max-w-[32em] text-muted-foreground">{ui.intro}</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-green">{ui.book}</a>
              <LLink href="/designer" className="btn-outline">{ui.work}</LLink>
            </p>
          </div>
          <div className="shot aspect-[4/5] lg:col-span-5">
            <Image src="/images/trainer/moment-workshop.jpg" alt={ui.photoAlt} fill priority quality={85} sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[50%_20%]" />
          </div>
        </div>
      </header>

      <section className="wrap section grid12">
        <div className="space-y-5 lg:col-span-8 lg:col-start-5">
          {PERSON_LONG_BIO[lang].map((p, i) => (
            <p key={p} className={i === 0 ? "lead" : "max-w-[66ch] text-muted-foreground"}>{p}</p>
          ))}
          <p><LLink href="/library" className="link inline-flex min-h-11 items-center">{ui.library}</LLink></p>
        </div>
      </section>

      <div className="wrap space-y-20 pb-[clamp(72px,9.5vw,144px)] lg:space-y-28">
        <section className="grid12" aria-labelledby="about-exp">
          <h2 id="about-exp" className="lg:col-span-4">{ui.experience}</h2>
          <ul className="rows lg:col-span-8">
            {aboutExperience.map((e) => {
              const x = localizedExperience(e, lang)
              return (
                <li key={e.id} className="grid gap-x-6 py-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
                  <span className="tnum text-muted-foreground">{x.period}</span>
                  <span><span className="font-semibold">{x.role}</span><span className="block text-muted-foreground">{x.company}</span></span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="grid12" aria-labelledby="about-edu">
          <h2 id="about-edu" className="lg:col-span-4">{ui.education}</h2>
          <ul className="rows lg:col-span-8">
            {education.map((e) => {
              const x = localizedEducation(e, lang)
              return (
                <li key={e.id} className="grid gap-x-6 py-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
                  <span className="tnum text-muted-foreground">{x.year}</span>
                  <span><span className="font-semibold">{x.degree}</span><span className="block text-muted-foreground">{x.school}, {x.location}</span></span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="grid12" aria-labelledby="about-certs">
          <h2 id="about-certs" className="lg:col-span-4">{ui.certs}</h2>
          <ul className="rows lg:col-span-8">
            {certifications.map((c) => {
              const x = localizedCertification(c, lang)
              return (
                <li key={c.id} className="grid gap-x-6 py-4 sm:grid-cols-[13rem_minmax(0,1fr)]">
                  <span className="tnum text-muted-foreground">{x.year}</span>
                  <span><span className="font-semibold">{x.title}</span><span className="block text-muted-foreground">{x.issuer}</span></span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="grid12" aria-labelledby="about-faq">
          <h2 id="about-faq" className="lg:col-span-4">{ui.faq}</h2>
          <FaqRows items={PERSON_FAQ[lang]} className="lg:col-span-8" />
        </section>
      </div>
    </article>
  )
}
