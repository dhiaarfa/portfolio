"use client"

import type React from "react"
import Image from "next/image"
import { Link } from "@/components/locale-link"
import { Calendar, Plus, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { PERSON_NAME, PERSON_LONG_BIO, PERSON_FAQ } from "@/lib/identity"
import {
  formatStat,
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
    kicker: "About",
    roles: "Graphic designer · Certified trainer · Web developer · Tunisia",
    numbers: "In numbers",
    experience: "Experience",
    education: "Education",
    certs: "Certifications",
    faq: "Questions people ask",
    profiles: "Official profiles",
    book: "Book a free 30-minute call",
    work: "See the work",
    participants: "participants trained",
    hours: "training hours",
    projects: "design projects",
    years: "years of experience",
  },
  fr: {
    kicker: "À propos",
    roles: "Designer graphique · Formateur certifié · Développeur web · Tunisie",
    numbers: "En chiffres",
    experience: "Expérience",
    education: "Formation",
    certs: "Certifications",
    faq: "Questions fréquentes",
    profiles: "Profils officiels",
    book: "Réserver un appel gratuit de 30 min",
    work: "Voir les réalisations",
    participants: "participants formés",
    hours: "heures de formation",
    projects: "projets de design",
    years: "ans d'expérience",
  },
  ar: {
    kicker: "نبذة",
    roles: "مصمم جرافيك · مدرّب معتمد · مطوّر ويب · تونس",
    numbers: "بالأرقام",
    experience: "الخبرة",
    education: "التعليم",
    certs: "الشهادات",
    faq: "أسئلة شائعة",
    profiles: "الحسابات الرسمية",
    book: "احجز مكالمة مجانية لمدة 30 دقيقة",
    work: "شاهد الأعمال",
    participants: "مشارك تم تدريبهم",
    hours: "ساعة تدريب",
    projects: "مشروع تصميم",
    years: "سنوات خبرة",
  },
}

// Same object names as the home desk legend (components/home/home-e.tsx)
const OBJECT_NAMES: Record<Lang, string[]> = {
  en: ["Camera", "Football", "Pantone cards"],
  fr: ["Appareil photo", "Ballon", "Nuancier Pantone"],
  ar: ["كاميرا", "كرة القدم", "بطاقات ألوان"],
}

const NAME: Record<Lang, string> = { en: PERSON_NAME, fr: PERSON_NAME, ar: "محمد ضياء عرفة" }

export default function AboutContent() {
  const { language } = useLanguage()
  const lang: Lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const ui = UI[lang]
  const prefix = lang === "en" ? "" : `/${lang}`

  const stats = [
    { v: formatStat("participantsTrained"), l: ui.participants },
    { v: formatStat("trainingHours"), l: ui.hours },
    { v: formatStat("designProjects"), l: ui.projects },
    { v: formatStat("yearsExperience"), l: ui.years },
  ]
  const profiles = [
    { name: "LinkedIn", href: siteConfig.linkedin },
    { name: "Behance", href: siteConfig.behance },
    { name: "GitHub", href: siteConfig.github },
    { name: "Instagram (Zia Studio)", href: siteConfig.instagram },
  ]

  const lede = ui.roles
  // Objects around the polaroid: varied sizes, numbered like the home desk.
  // [file, x, y, rotation, width % of the desk, float index, tag]
  const objects = [
    ["camera-polaroid", "-3%", "4%", "-8deg", 34, 0, "01"],
    ["football", "2%", "70%", "0deg", 19, 1, "02"],
    ["pantone", "70%", "66%", "9deg", 30, 2, "03"],
    ["app-ps", "78%", "10%", "8deg", 12, 3, ""],
    ["app-ai", "86%", "34%", "-10deg", 8, 4, ""],
    ["app-claude", "14%", "46%", "-6deg", 10, 5, ""],
  ] as const
  const legend = OBJECT_NAMES[lang]
  const num = (v: string) => {
    const m = v.match(/^([\d.,]+)(.*)$/)
    return m ? (
      <>
        {m[1]}
        {m[2] && <sup>{m[2]}</sup>}
      </>
    ) : (
      v
    )
  }

  return (
    <article className="ep ep-about">
      {/* Opening: a polaroid of Mohamed on the desk, his things around it */}
      <header className="ep-wrap ep-hero">
        <div className="ep-hero-txt">
          <span className="sticker">{lang === "fr" ? "Ravi de vous rencontrer" : lang === "ar" ? "تشرفت بمعرفتك" : "Nice to meet you"}</span>
          <p className="ep-mono ep-kicker">({ui.kicker})</p>
          <h1 className="ep-h1">{NAME[lang]}</h1>
          <p className="ep-sub">{lede}</p>
          <p className="ep-lede">
            {lang === "fr"
              ? "Bienvenue dans mon petit coin. Je travaille depuis la Tunisie, en arabe, en français et en anglais. Voici la version courte de mon parcours."
              : lang === "ar"
                ? "أهلاً بك في ركني الصغير. أعمل من تونس بالعربية والفرنسية والإنجليزية. هذه نسخة مختصرة من مسيرتي."
                : "Welcome to my little corner. I work from Tunisia in Arabic, French and English. Here's the short version of my story."}
          </p>
          <div className="he-btns">
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-pill">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {ui.book}
            </a>
            <Link href={`${prefix}/designer`} className="he-pill he-ghost">
              {ui.work}
            </Link>
          </div>
        </div>

        <div className="ep-desk-wrap">
          <div className="ep-desk">
            <figure className="ep-pola">
              <Image
                src="/images/photos/dhia-main.png"
                alt={`${PERSON_NAME}, graphic designer, certified trainer and web developer in Tunisia`}
                width={560}
                height={596}
                priority
                sizes="(max-width: 760px) 56vw, 300px"
              />
              <figcaption>{NAME[lang]}</figcaption>
            </figure>
            {objects.map(([f, x, y, r, w, i, tag]) => (
              <span key={f} className="ep-objw" style={{ "--x": x, "--y": y, "--w": `${w}%` } as React.CSSProperties}>
                <Image
                  src={`/img/e/${f}.webp`}
                  alt=""
                  width={320}
                  height={320}
                  sizes="(max-width: 760px) 34vw, 200px"
                  className={f.startsWith("app-") ? "ep-obj ep-app" : "ep-obj"}
                  style={{ "--r": r, "--i": i } as React.CSSProperties}
                />
                {tag && <span className="ep-tag" aria-hidden>({tag})</span>}
              </span>
            ))}
          </div>
          <p className="ep-legend" aria-hidden>
            {legend.map((n, k) => (
              <span key={n}>({String(k + 1).padStart(2, "0")}) {n}</span>
            ))}
          </p>
        </div>
      </header>

      <section className="ep-wrap ep-bio">
        {PERSON_LONG_BIO[lang].map((p, k) => (
          <p key={p} className={k === 0 ? "ep-bio-first" : undefined}>{p}</p>
        ))}
      </section>

      <section className="ep-wrap" aria-labelledby="about-numbers">
        <div className="he-nums ep-nums">
          <h2 id="about-numbers" className="ep-nums-h">{ui.numbers}</h2>
          <dl className="ep-nums-dl">
            {stats.map((s) => (
              <div key={s.l}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="he-n" dir="ltr">{num(s.v)}</dd>
                <dd className="ep-stat-l">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ep-wrap ep-sec ep-split" aria-labelledby="about-exp">
        <div className="ep-sh">
          <p className="ep-mono">(01)</p>
          <h2 id="about-exp" className="ep-h2">{ui.experience}</h2>
        </div>
        <ul className="ep-rows">
          {aboutExperience.map((e) => {
            const x = localizedExperience(e, lang)
            return (
              <li key={e.id} className="ep-row">
                <span className="ep-mono ep-when">{x.period}</span>
                <span className="ep-what">
                  <b>{x.role}</b>
                  <span> · {x.company}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="ep-wrap ep-sec ep-two">
        <section aria-labelledby="about-edu">
          <div className="ep-sh">
            <p className="ep-mono">(02)</p>
            <h2 id="about-edu" className="ep-h2">{ui.education}</h2>
          </div>
          <ul className="ep-rows">
            {education.map((e) => {
              const x = localizedEducation(e, lang)
              return (
                <li key={e.id} className="ep-row ep-row-stack">
                  <b>{x.degree}</b>
                  <span>{x.school}, {x.location} · <span className="ep-mono">{x.year}</span></span>
                </li>
              )
            })}
          </ul>
        </section>
        <section aria-labelledby="about-certs">
          <div className="ep-sh">
            <p className="ep-mono">(03)</p>
            <h2 id="about-certs" className="ep-h2">{ui.certs}</h2>
          </div>
          <ul className="ep-rows">
            {certifications.map((c) => {
              const x = localizedCertification(c, lang)
              return (
                <li key={c.id} className="ep-row ep-row-stack">
                  <b>{x.title}</b>
                  <span>{x.issuer} · <span className="ep-mono">{x.year}</span></span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <section className="ep-wrap ep-sec ep-split" aria-labelledby="about-faq">
        <div className="ep-sh">
          <p className="ep-mono">(04)</p>
          <h2 id="about-faq" className="ep-h2">{ui.faq}</h2>
        </div>
        <div className="ep-faq">
          {PERSON_FAQ[lang].map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <Plus className="ep-faq-i" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ep-wrap ep-sec ep-split ep-last" aria-labelledby="about-profiles">
        <div className="ep-sh">
          <p className="ep-mono">(05)</p>
          <h2 id="about-profiles" className="ep-h2">{ui.profiles}</h2>
        </div>
        <ul className="ep-pills">
          {profiles.map((p) => (
            <li key={p.name}>
              <a href={p.href} target="_blank" rel="me noopener noreferrer" className="he-pill he-ghost">
                {p.name}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
