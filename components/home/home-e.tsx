"use client"

/**
 * Home, look E (Dec 2026, Dhia's pick from four reference sites).
 * Every sentence here is the live site's own copy (same i18n keys and
 * strings as the previous HomePageClient); only the layout changed.
 * Objects around the laptop are cut-outs from free-licence photos, see
 * public/img/e/SOURCES.txt.
 */

import { useEffect, useState } from "react"
import Image from "next/image"
import { Link } from "@/components/locale-link"
import { ArrowRight, Calendar } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { AnimatedNumber } from "@/components/ui/animated-number"
import ClientLogosStrip from "@/components/client-logos-strip"
import HowWeWorkSection from "@/components/how-we-work-section"
import HomeQuotes from "@/components/home-quotes"
import { selectedWork, localizeProject } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"

function useTunisTime(language: string) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  if (!now) return { time: "", day: "" }
  const locale = language === "ar" ? "ar-TN" : language === "fr" ? "fr-FR" : "en-GB"
  return {
    time: now.toLocaleTimeString("en-GB", { timeZone: "Africa/Tunis", hour: "2-digit", minute: "2-digit" }),
    day: now.toLocaleDateString(locale, { timeZone: "Africa/Tunis", weekday: "long", day: "numeric", month: "long" }),
  }
}

/* name, left, top, rotation, width (px) on desktop; left, top on phones */
// [file, x, y, rotation, width at 1440px, phone x, phone y]
const OBJECTS = [
  ["camera-polaroid", "4%", "12%", "-6deg", 236, "2%", "4%"],
  ["football", "14%", "70%", "0deg", 124, "30%", "74%"],
  ["clapper", "71%", "4%", "6deg", 196, "39%", "0%"],
  ["filmstrip", "87%", "31%", "-4deg", 104, "58%", "71%"],
  ["pantone", "4%", "45%", "-8deg", 166, "1%", "72%"],
  ["mic", "73%", "70%", "-10deg", 214, "75%", "2%"],
  ["headphones", "24%", "2%", "8deg", 150, "77%", "76%"],
] as const

// Tools Mohamed works with: small app tiles among the objects, no numbered tag
const APPS = [
  ["app-ps", "60%", "6%", "7deg", 66, "10%", "19%"],
  ["app-ai", "39%", "9%", "-9deg", 50, "47%", "22%"],
  ["app-claude", "91%", "56%", "10deg", 58, "82%", "18%"],
] as const

/* Christine-style folders: one colour pair per project, in selectedWork order */
const FOLDER = [
  ["#f6c98b", "linear-gradient(160deg,#fde1a8,#f7b977)"],
  ["#c9ef6d", "linear-gradient(160deg,#e9fb9f,#c6ec5e)"],
  ["#a9d6e8", "linear-gradient(160deg,#cdeaf2,#a9d3e6)"],
  ["#f6b9d6", "linear-gradient(160deg,#fcd5e6,#f4aacb)"],
  ["#d9cdf6", "linear-gradient(160deg,#ebe4fb,#cfc1f3)"],
  ["#f3e3c3", "linear-gradient(160deg,#fbf1dc,#efdcb4)"],
]
/* Images that peek out of each folder: [main, ...more], the project's own work */
const SPILL: Record<string, string[]> = {
  "CRIT Tunisie": ["/images/crit-screenshots/homepage.png", "/projects/crit-tunisie-brand.png", "/images/projects/crit/jobs.png"],
  "MeetUp Pro": ["/images/meetuppro-thumbnail.png", "/images/projects/meetup-mark.jpg", "/images/projects/meetup-posts.jpg", "/images/projects/meetup-tablet.jpg"],
  "Youth Impact": ["/images/projects/youth-impact-cover.jpg", "/images/projects/youth-impact-logo.jpg", "/images/projects/youth-impact-clubs.jpg", "/images/projects/youth-impact-door.jpg"],
  "Tafani Travel": ["/images/tafani-white-png.png"],
  "DigiMyTech Talent Hub": ["/images/projects/digimytch/home-live.jpg", "/images/projects/digimytch/logo-lockup.jpg", "/images/projects/digimytch/kanban.png"],
  "EL BACKSTORY": ["/media/elbackstory/eb-1.jpg", "/media/elbackstory/eb-2.jpg", "/media/elbackstory/eb-3.jpg", "/media/elbackstory/eb-4.jpg"],
  Nakkla: ["/images/projects/nakkla-boxes.jpg", "/images/projects/nakkla-mark.jpg", "/images/projects/nakkla-open.jpg"],
}

/* Short labels under each project name */
const TAGS: Record<string, Record<string, string[]>> = {
  "CRIT Tunisie": { en: ["Recruitment website", "Next.js"], fr: ["Site de recrutement", "Next.js"], ar: ["موقع توظيف", "Next.js"] },
  "MeetUp Pro": { en: ["Event identity", "Campaign"], fr: ["Identité d'événement", "Campagne"], ar: ["هوية فعالية", "حملة"] },
  "Youth Impact": { en: ["NGO identity", "Brand guide"], fr: ["Identité d'ONG", "Guide de marque"], ar: ["هوية جمعية", "دليل العلامة"] },
  "Tafani Travel": { en: ["Travel brand", "Logo system"], fr: ["Marque de voyage", "Système de logo"], ar: ["علامة سفر", "نظام الشعار"] },
  "DigiMyTech Talent Hub": { en: ["AI job platform", "Graduation project"], fr: ["Plateforme emploi IA", "Projet de fin d'études"], ar: ["منصة توظيف بالذكاء الاصطناعي", "مشروع تخرج"] },
  "EL BACKSTORY": { en: ["Explainer reels", "Motion design"], fr: ["Reels explicatifs", "Motion design"], ar: ["ريلز تفسيرية", "موشن ديزاين"] },
  Nakkla: { en: ["Packaging", "Illustration"], fr: ["Packaging", "Illustration"], ar: ["تغليف", "رسم"] },
}

export default function HomeE() {
  const { t, language } = useLanguage()
  const { time, day } = useTunisTime(language)
  const name = language === "ar" ? "ضياء" : "Dhia"

  const part1 = t("homeHeroTaglinePart1")
  const cut = part1.lastIndexOf(" ")
  const lead = cut > 0 ? part1.slice(0, cut + 1) : ""
  const last = cut > 0 ? part1.slice(cut + 1) : part1

  const roles = [
    {
      slug: "designer",
      title: "Zia Studio",
      descriptionKey: "roleDesignerDescription",
      cta: "viewDesignWork",
      line: (language === "fr" ? ["Identité de marque", "UI/UX", "Motion", "Print"] : language === "ar" ? ["هوية بصرية", "UI/UX", "موشن", "مطبوعات"] : ["Brand Identity", "UI/UX", "Motion", "Print"]).join(" · "),
    },
    {
      slug: "trainer",
      title: t("pillarYouthDevelopment"),
      descriptionKey: "roleTrainerDescription",
      cta: "exploreTraining",
      line: ([
        [siteConfig.stats.participants, t("statLabelParticipants")],
        [siteConfig.stats.trainingHours, t("statLabelHours")],
        [siteConfig.stats.facilitationHours, t("statLabelFacilitationHrs")],
      ] as const).map(([v, l]) => `${Number(v).toLocaleString("en-US")}+ ${l}`).join(" · "),
    },
    {
      slug: "developer",
      title: t("pillarFullStackDevelopment"),
      descriptionKey: "roleDeveloperDescription",
      cta: "seeMyProjects",
      line: (language === "fr" ? ["Sites web", "Applications web", "Responsive", "Rapide"] : language === "ar" ? ["مواقع ويب", "تطبيقات ويب", "متجاوب", "سريع"] : ["Websites", "Web apps", "Responsive", "Fast"]).join(" · "),
    },
  ]

  return (
    <div className="he">
      {/* Opening: a laptop with Dhia's photo on screen, his things around it */}
      <section className="he-wrap he-top" aria-labelledby="he-h1">
        <p className="he-hi">
          <span className="he-dot" aria-hidden />
          {language === "fr" ? "Disponible pour projets" : language === "ar" ? "متاح لمشاريع جديدة" : "Open for new projects"}
        </p>
        <div className="he-desk">
          <div className="he-lap">
            <Image src="/img/e/laptop-dhia.webp" alt="" width={900} height={753} priority sizes="(max-width: 760px) 88vw, 620px" />
            <div className="he-screen" aria-hidden>
              <div className="he-status"><span>{time}</span><span>{day}</span></div>
              <div className="he-sel">
                <i /><i /><i /><i />
                <b>Mohamed</b><b>Dhia</b><b>Arfa</b>
                <span>محمد ضياء عرفة</span>
                <svg className="he-cursor" viewBox="0 0 24 24"><path d="M3 2l17 8-7 2-3 7z" fill="#111" stroke="#fff" strokeWidth="1.2" /></svg>
              </div>
            </div>
          </div>
          {OBJECTS.map(([src, x, y, r, w, mx, my], i) => (
            <span key={src} aria-hidden>
              <Image
                className="he-obj"
                src={`/img/e/${src}.webp`}
                alt=""
                width={640}
                height={640}
                sizes="200px"
                style={{ ["--x" as string]: x, ["--y" as string]: y, ["--mx" as string]: mx, ["--my" as string]: my, ["--w" as string]: w, ["--i" as string]: i, rotate: r }}
              />
            </span>
          ))}
          {APPS.map(([src, x, y, r, w, mx, my], i) => (
            <Image
              key={src}
              aria-hidden
              className="he-obj he-app"
              src={`/img/e/${src}.webp`}
              alt=""
              width={256}
              height={256}
              sizes="70px"
              style={{ ["--x" as string]: x, ["--y" as string]: y, ["--mx" as string]: mx, ["--my" as string]: my, ["--w" as string]: w, ["--i" as string]: i + 7, rotate: r }}
            />
          ))}
        </div>

        <div className="he-state">
          <div>
            <p className="he-greet">{t("helloGreeting")} <b>{name}</b></p>
            <h1 id="he-h1" className="he-h1">
              <b>{lead}<em className="he-ring">{last}<svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden><path pathLength={1} d="M150 9C112 1 46 4 18 22 -4 37 8 62 52 71c42 8 105 5 133-12 20-13 13-36-16-46C140 3 98 2 70 8" /></svg></em></b>{" "}
              <span>{t("homeHeroTaglinePart2")}</span>
            </h1>
          </div>
          <div className="he-side">
            <div className="he-btns">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-pill">
                <Calendar className="w-4 h-4" aria-hidden />{t("bookFreeConsultation")}
              </a>
              <a href="#expertise" className="he-pill he-ghost">
                {t("exploreMyWork")}<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise: the three tracks */}
      <section id="expertise" className="he-wrap he-sec">
        <h2 className="he-h2"><b>{t("homeExpertiseLine1")}</b> {t("homeExpertiseLine2")}</h2>
        <p className="he-lede">{t("homeExpertiseDesc")}</p>
        <div className="he-cards">
          {roles.map((r, i) => (
            <Link key={r.slug} href={`/${r.slug}`} className="he-card">
              <h3>{r.title}</h3>
              <p>{t(r.descriptionKey)}</p>
              <p className="he-line">{r.line}</p>
              <span className="he-more">{t(r.cta)}<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Numbers band */}
      <section className="he-wrap">
        <div className="he-nums">
          <span className="he-badge" aria-hidden>{language === "fr" ? "Chiffres" : language === "ar" ? "أرقام" : "Numbers"}</span>
          {([
            [siteConfig.stats.participants, "statParticipantsTrained"],
            [siteConfig.stats.trainingHours, "statTrainingHoursLabel"],
            [siteConfig.stats.designProjects, "statDesignProjectsLabel"],
            [siteConfig.stats.yearsExperience, "statYearsExperienceLabel"],
          ] as const).map(([val, key]) => (
            <div key={key}>
              <div className="he-n" dir="ltr"><AnimatedNumber value={Number(val)} instant /><sup>+</sup></div>
              <p>{t(key)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work as folders */}
      <section className="he-board" aria-labelledby="he-work">
        <div className="he-wrap">
          <h2 id="he-work" className="he-h2"><b>{t("homeSelectedWorkTitle")}</b></h2>
          <p className="he-lede">{t("homeSelectedWorkSubtitle")}</p>
          <div className="he-folders">
            {selectedWork.map((raw, i) => {
              const p = localizeProject(raw, language)
              const external = p.href?.startsWith("http")
              const inner = (
                <>
                  <span className="he-back" />
                  <span className="he-tab" dir="ltr">_{p.name.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/_$/, "")}</span>
                  <span className="he-spill" aria-hidden>
                    {(SPILL[raw.name] ?? (p.image ? [p.image] : [])).map((src, k) => (
                      <Image key={src} src={src} alt="" width={480} height={360} sizes={k === 0 ? "220px" : "140px"} className={`he-s${k + 1}`} />
                    ))}
                  </span>
                  <span className={`he-front${i === 3 ? " ring" : ""}`}>
                    <span className="he-pname">{p.name}</span>
                    <span className="he-ptags">{(TAGS[raw.name]?.[language] ?? TAGS[raw.name]?.en ?? [p.meta]).map((l) => <span key={l} className="he-ptag">{l}</span>)}</span>
                    <span className="he-desc">{p.description}</span>
                  </span>
                </>
              )
              const style = { ["--b" as string]: FOLDER[i % 6][0], ["--f" as string]: FOLDER[i % 6][1] }
              return p.href ? (
                external ? (
                  <a key={raw.name} href={p.href} target="_blank" rel="noopener noreferrer" className="he-fold" style={style}>{inner}</a>
                ) : (
                  <Link key={raw.name} href={p.href} className="he-fold" style={style}>{inner}</Link>
                )
              ) : (
                <div key={raw.name} className="he-fold" style={style}>{inner}</div>
              )
            })}
          </div>
          <nav className="he-links" aria-label={t("homeSelectedWorkTitle")}>
            {[
              { href: "/designer", key: "viewDesignWork" },
              { href: "/trainer", key: "exploreTraining" },
              { href: "/developer", key: "seeMyProjects" },
            ].map(({ href, key }) => (
              <Link key={href} href={href}>{t(key)}<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden /></Link>
            ))}
          </nav>
        </div>
      </section>

      <ClientLogosStrip />
      <HomeQuotes ids={["yassine", "youssef", "amir"]} />
      <HowWeWorkSection />

      <section className="he-wrap he-sec">
        <div className="he-cta">
          <p className="he-mono">{language === "fr" ? "On se parle ?" : language === "ar" ? "لنتحدث؟" : "Let's talk"}</p>
          <h2 className="he-h2"><b>{language === "fr" ? "Envie de construire quelque chose ensemble ?" : language === "ar" ? "هل نبني شيئاً معاً؟" : "Ready to build something together?"}</b></h2>
          <p className="he-lede">{language === "fr" ? "Je serais ravi d'en discuter. Un appel de 30 minutes, sans engagement." : language === "ar" ? "يسعدني أن نتحدث. مكالمة 30 دقيقة، بلا التزام." : "I'd love to hear about it. A 30-minute call, no commitment."}</p>
          <div className="he-btns">
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-pill"><Calendar className="w-4 h-4" aria-hidden />{t("bookFreeConsultation")}</a>
            <a href={`mailto:${siteConfig.email}`} className="he-pill he-ghost">{siteConfig.email}</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="he-pill he-ghost">LinkedIn</a>
          </div>
        </div>
      </section>
    </div>
  )
}
