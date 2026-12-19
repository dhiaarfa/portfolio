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

const LEGEND: Record<string, string[]> = {
  en: ["Laptop", "Camera", "Football", "Clapper board", "Film strip", "Pantone cards", "Microphone", "Headphones"],
  fr: ["Ordinateur", "Appareil photo", "Ballon", "Clap", "Pellicule", "Nuancier Pantone", "Micro", "Casque"],
  ar: ["حاسوب", "كاميرا", "كرة القدم", "لوح التصوير", "شريط سينما", "بطاقات ألوان", "ميكروفون", "سمّاعات"],
}

/* Christine-style folders: one colour pair per project, in selectedWork order */
const FOLDER = [
  ["#f6c98b", "linear-gradient(160deg,#fde1a8,#f7b977)"],
  ["#c9ef6d", "linear-gradient(160deg,#e9fb9f,#c6ec5e)"],
  ["#a9d6e8", "linear-gradient(160deg,#cdeaf2,#a9d3e6)"],
  ["#f6b9d6", "linear-gradient(160deg,#fcd5e6,#f4aacb)"],
  ["#d9cdf6", "linear-gradient(160deg,#ebe4fb,#cfc1f3)"],
  ["#f3e3c3", "linear-gradient(160deg,#fbf1dc,#efdcb4)"],
]
const SECOND_IMAGE: Record<string, string> = {
  "CRIT Tunisie": "/projects/crit-tunisie-brand.png",
  "MeetUp Pro": "/img/e/mic.webp",
  "Best Dates & Fruits": "/images/bdaf-screenshots/products.png",
  "Tafani Travel": "/img/e/camera-polaroid.webp",
  "DigiMyTech Talent Hub": "/images/projects/digimytch/dashboard.png",
  Nakkla: "/images/bdaf-screenshots/fruits.png",
}

export default function HomeE() {
  const { t, language } = useLanguage()
  const { time, day } = useTunisTime(language)
  const name = language === "ar" ? "ضياء" : "Dhia"
  const legend = LEGEND[language] ?? LEGEND.en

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
              <span className="he-tag" style={{ left: x, top: `calc(${y} - 20px)` }}>(0{i + 2})</span>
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
          <p className="he-legend" aria-hidden>{legend.map((l, i) => `(0${i + 1}) ${l}`).join(" / ")}</p>
        </div>

        <div className="he-state">
          <div>
            <p className="he-greet">{t("helloGreeting")} <b>{name}</b></p>
            <h1 id="he-h1" className="he-h1">
              <b>{lead}<em>{last}</em></b>{" "}
              <span>{t("homeHeroTaglinePart2")}</span>
            </h1>
          </div>
          <div className="he-side">
            <ul className="he-proof">
              {["heroProof1", "heroProof2", "heroProof3"].map((k) => <li key={k}>{t(k)}</li>)}
            </ul>
            <div className="he-btns">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-pill">
                <Calendar className="w-4 h-4" aria-hidden />{t("bookFreeConsultation")}
              </a>
              <a href="#expertise" className="he-pill he-ghost">
                {t("exploreMyWork")}<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden />
              </a>
            </div>
            <p className="he-small">{t("footerCallShort")}</p>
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
              <span className="he-mono">[0{i + 1}]</span>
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
                    {p.image && <Image src={p.image} alt="" width={480} height={360} sizes="220px" className="he-s1" />}
                    {SECOND_IMAGE[raw.name] && <Image src={SECOND_IMAGE[raw.name]} alt="" width={360} height={300} sizes="160px" className="he-s2" />}
                  </span>
                  <span className={`he-front${i === 3 ? " ring" : ""}`}>
                    <span className="he-ptag">{p.meta}</span>
                    <span className="he-pname">{p.name}</span>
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
