"use client"

import Image from "next/image"
import { Link } from "@/components/locale-link"
import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { homeCopy } from "@/lib/i18n/home-d"
import { siteConfig } from "@/lib/site-config"
import { allTestimonials as testimonials } from "@/lib/testimonials"

/** Dec 2026 home: "two scripts, one person". C's dark opening (both names
 *  around the portrait), then B's light pages (the work inside the opening
 *  sentence, work on identical mats, three colour rooms). Rules from the
 *  inspiration rounds: the outlined hard-shadow look lives on one object
 *  (the Book a call button in the navbar), and lime only marks what is
 *  live or active. */

type Work = { key: string; name: string; what: { en: string; fr: string; ar: string }; year?: string; img: string; href: string; pos?: string; tall?: boolean }

const WORK: Work[] = [
  { key: "speranza", name: "Speranza Café", what: { en: "Identity, packaging, Arabic campaigns", fr: "Identité, packaging, campagnes en arabe", ar: "هوية، تغليف وحملات بالعربية" }, year: "2025", img: "/images/speranza-pasta.jpg", href: "/work/speranza-cafe", pos: "50% 14%" },
  { key: "nakkla", name: "Délice Nakkla", what: { en: "Packaging and website", fr: "Packaging et site web", ar: "تغليف وموقع ويب" }, img: "/projects/nakkla.jpg", href: "/designer", tall: true },
  { key: "meetup", name: "MeetUp Pro", what: { en: "Event branding and campaign", fr: "Identité d’événement et campagne", ar: "هوية حدث وحملة" }, year: "2023", img: "/images/meetuppro-thumbnail.png", href: "/work/meetup-pro", tall: true },
  { key: "onespace", name: "ONE SPACE", what: { en: "Identity and stationery", fr: "Identité et papeterie", ar: "هوية ومطبوعات" }, img: "/images/one-space-cards.jpg", href: "/work/one-space" },
  { key: "traveltodo", name: "TravelTodo", what: { en: "Billboard and social campaign", fr: "Panneau et campagne sociale", ar: "لوحة إعلانية وحملة" }, img: "/images/billboard-48x14-ft-mockup-3.jpeg", href: "/work/traveltodo-campaign" },
  { key: "crit", name: "CRIT Tunisie", what: { en: "Website, built and shipped", fr: "Site web, conçu et mis en ligne", ar: "موقع ويب، من البناء إلى الإطلاق" }, year: "2025", img: "/images/crit-screenshots/homepage.png", href: "/work/crit-tunisie" },
]

const ORGS = ["USAID / Ma3an", "IOM", "IFMSA", "JCI", "AIESEC", "Enactus", "Junior Enterprises Tunisia", "CRIT Tunisie", "Google Developer Groups", "AssociaMed", "TIMUN"]
const OBJECTS = ["/img/emoji/artist_palette_3d.png", "/img/emoji/studio_microphone_3d.png", "/img/emoji/laptop_3d.png"]

/** Tunis local time, refreshed every 20 s. Empty on the server so the
 *  markup matches before hydration. */
export function useTunisClock() {
  const [now, setNow] = useState("")
  useEffect(() => {
    const f = () => setNow(new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Tunis", hour: "2-digit", minute: "2-digit" }))
    f()
    const id = setInterval(f, 20000)
    return () => clearInterval(id)
  }, [])
  return now
}

function Inline({ src, tall, label }: { src: string; tall?: boolean; label: string }) {
  return (
    <span className={`hd-in${tall ? " t" : ""}`} aria-hidden>
      <Image src={src} alt="" fill sizes="120px" className="object-cover" />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export default function HomeD() {
  const { language } = useLanguage()
  const c = homeCopy(language)
  const ar = language === "ar"
  const clock = useTunisClock()
  const [active, setActive] = useState(WORK[0].key)
  const mats = useRef<HTMLDivElement>(null)

  // Light the index row of the work in the middle of the screen.
  useEffect(() => {
    const root = mats.current
    if (!root) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.k || WORK[0].key)),
      { rootMargin: "-45% 0px -45% 0px" }
    )
    root.querySelectorAll<HTMLElement>("[data-k]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const amir = testimonials.find((q) => q.id === "amir")
  const quote = amir ? (language === "fr" ? amir.quoteFr : ar ? amir.quoteAr : amir.quoteEn) : ""
  const what = (w: Work) => (language === "fr" ? w.what.fr : ar ? w.what.ar : w.what.en)
  const s = c.statement
  const mat = (w: Work) => (
    <Link key={w.key} href={w.href} data-k={w.key} className={`hd-mat${w.tall ? " tall" : ""}`}>
      <span className="hd-mat-img">
        <Image src={w.img} alt={`${w.name}: ${what(w)}`} fill sizes="(max-width: 760px) 92vw, 60vw" className="object-cover" style={w.pos ? { objectPosition: w.pos } : undefined} />
      </span>
      <span className="hd-cap"><b>{w.name}</b><span>{what(w)}</span></span>
    </Link>
  )

  return (
    <div className="hd">
      {/* 1. Two scripts around the portrait */}
      <section className="hd-hero hd-pad" aria-label={ar ? "ضياء عرفة" : "Dhia Arfa"}>
        <p className="hd-n lat" lang="en" dir="ltr">Dhia<br />Arfa</p>
        <div className="hd-portrait">
          <Image src="/images/photos/dhia-main.png" alt={ar ? "صورة ضياء عرفة" : "Portrait of Dhia Arfa"} fill priority sizes="(max-width: 760px) 60vw, 300px" className="object-cover" style={{ objectPosition: "50% 22%" }} />
        </div>
        <p className="hd-n ara" lang="ar" dir="rtl">ضياء<br />عرفة</p>
        <div className="hd-bar hd-meta">
          <span><span className="hd-dot" aria-hidden />{c.open}</span>
          <span suppressHydrationWarning>{clock && `${c.city} ${clock}`}</span>
          <span className="hd-sp" />
          <span>{c.langs}</span>
        </div>
      </section>

      <div className="hd-paper">
        {/* 2. The work inside the sentence */}
        <section className="hd-state hd-pad">
          <h1>
            {s.pre && <>{s.pre} </>}
            <span className="hd-v sel">{s.design}</span> <Inline src="/images/speranza-benna.jpg" tall label="Speranza Café" /> {s.ids}{" "}
            <span className="hd-v chalk">{s.train}</span> <Inline src="/images/trainer/moment-group.jpg" label="Workshop" /> {s.people}{" "}
            <span className="hd-v caret">{s.build}</span> <Inline src="/images/bdaf-thumbnail.png" label="Best Dates & Fruits" /> {s.sites} {s.post}
          </h1>
          <p className="hd-sub"><span>{c.sub[0]}</span><span>{c.sub[1]}</span></p>
        </section>

        {/* 3. Work on identical mats, with an index that follows the scroll */}
        <section className="hd-work hd-pad" id="work">
          <aside>
            <h2>{c.workTitle}</h2>
            <ol>
              {WORK.map((w) => (
                <li key={w.key} className={active === w.key ? "on" : ""}>
                  <a href={`#m-${w.key}`}>{w.name}</a>
                  <span className="hd-meta">{w.year ?? ""}</span>
                </li>
              ))}
            </ol>
          </aside>
          <div className="hd-mats" ref={mats}>
            {mat(WORK[0])}
            <div className="hd-duo">{mat(WORK[1])}{mat(WORK[2])}</div>
            {WORK.slice(3).map(mat)}
          </div>
        </section>
      </div>

      {/* 4. Training: one photo, one number */}
      <section className="hd-train">
        <Image src="/images/trainer/moment-group.jpg" alt={ar ? "مجموعة متدرّبين في ورشة" : "A group of participants after a workshop"} fill sizes="100vw" className="object-cover" />
        <div className="hd-train-txt hd-pad">
          <p className="hd-num" dir="ltr">{Number(siteConfig.stats.participants).toLocaleString("en-US")}+</p>
          <p>{c.trainLine}</p>
        </div>
      </section>

      <div className="hd-paper">
        {/* 5. Three rooms, one object each */}
        <section className="hd-sec hd-pad">
          <h2>{c.roomsTitle}</h2>
          <div className="hd-rooms">
            {c.rooms.map((r, i) => (
              <Link key={r.href} href={r.href} className={`hd-room r${i + 1}`}>
                <span>
                  <span className="hd-room-t">{r.title}<small lang={ar ? "en" : "ar"}>{r.other}</small></span>
                  <span className="hd-room-l">{r.line}</span>
                </span>
                <Image src={OBJECTS[i]} alt="" width={160} height={160} className="hd-obj" />
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Organisations inside a sentence, then one quote */}
        <section className="hd-orgs hd-pad">
          <p>
            <i>{c.orgsLead} </i>
            {ORGS.map((o, i) => (
              <span key={o}><b>{o}</b>{i < ORGS.length - 1 ? <i>{ar ? "، " : ", "}</i> : <i>.</i>}</span>
            ))}
          </p>
        </section>
        {amir && (
          <section className="hd-q hd-pad">
            <div className="hd-q-img">
              <Image src="/images/trainer/moment-keynote.jpg" alt={ar ? "ضياء يتحدث على المنصة" : "Dhia speaking on stage"} fill sizes="(max-width: 760px) 92vw, 32vw" className="object-cover" />
            </div>
            <figure>
              <blockquote>“{quote}”</blockquote>
              <figcaption className="hd-meta">{ar ? amir.nameAr : amir.name}, MeetUp Pro 1.0</figcaption>
            </figure>
          </section>
        )}
      </div>
    </div>
  )
}
