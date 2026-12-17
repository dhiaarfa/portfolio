"use client"

import Image from "next/image"
import type { ReactNode } from "react"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import NameLockup from "@/components/name-lockup"
import WorkIndex from "@/components/work-index"
import HomeQuotes from "@/components/home-quotes"
import ProcessLines from "@/components/how-we-work-section"
import { LLink } from "@/components/l-link"
import { useLanguage } from "@/components/language-provider"
import { siteConfig } from "@/lib/site-config"
import { workBySlug } from "@/lib/work"
import { workCovers } from "@/lib/work-covers"

/** Draft copy (Dec 2026 audit, buyer-first hero): waiting for Dhia's yes.
 *  Every fact below already stands elsewhere on the site (lib/work.ts
 *  outcomes, the FAQ timings, lib/trainer.ts formats). */
const work = (slug: string) => function WorkName(chunks: string) {
  return <LLink key={slug} href={`/work/${slug}`} className="link">{chunks}</LLink>
}
const speranza = work("speranza-cafe")
const crit = work("crit-tunisie")
const oneSpace = work("one-space")

const COPY: Record<"en" | "fr" | "ar", {
  h1: string; sub: string; seeWork: string
  covers: Record<"best-dates-fruits" | "speranza-cafe" | "one-space", string>
  proof: ReactNode; index: string; allWork: string
  biz: { title: string; text: string; brand: string; web: string }
  ngo: { title: string; text: string; link: string }
  portraitAlt: string
  process: { heading: string; steps: { title: string; text: string; time: string }[] }
}> = {
  en: {
    h1: "I design Arabic and French brand identities for Tunisian businesses, and build the website that carries them.",
    sub: "Also workshops and training of trainers for NGOs and youth programmes, in Arabic, French and English.",
    seeWork: "See the work",
    covers: { "best-dates-fruits": "Packaging and website", "speranza-cafe": "Identity and Arabic campaign visuals", "one-space": "Brand identity and stationery" },
    proof: <>Recently: an identity for {speranza("Speranza Café")} that runs from its packaging to its Instagram, a recruitment site for {crit("CRIT Tunisie")}, live in production, and a gold stationery system for {oneSpace("ONE SPACE")}, used on its cards, letterhead and client documents.</>,
    index: "More projects", allWork: "All work and services",
    biz: { title: "For businesses", text: "A brand identity that works in Arabic and Latin, then a website built on it by the same person. Nothing gets lost between designer and developer.", brand: "Brand identity", web: "Websites" },
    ngo: { title: "For NGOs and youth programmes", text: "Half-day workshops, multi-session programmes and training of trainers. Each one starts from a needs analysis and is run by a CNFCPP-certified trainer.", link: "Training and facilitation" },
    portraitAlt: "Dhia speaking into a microphone in front of a wall of blue zellige tiles",
    process: {
      heading: "How a project runs",
      steps: [
        { title: "Free call", text: "We clarify your goal, your audience, and whether I am the right person for it.", time: "30 minutes" },
        { title: "Brief and written quote", text: "Scope, timeline and price on paper, so you know what you will get.", time: "Before any work starts" },
        { title: "Design, build, revisions", text: "You see the work as it takes shape and we refine it together until handover.", time: "2 to 4 weeks for an identity, 2 to 8 for a website" },
      ],
    },
  },
  fr: {
    h1: "Je crée des identités de marque en arabe et en français pour les entreprises tunisiennes, et je construis le site qui les porte.",
    sub: "Et aussi des ateliers et des formations de formateurs pour les ONG et les programmes jeunesse, en arabe, français et anglais.",
    seeWork: "Voir les projets",
    covers: { "best-dates-fruits": "Packaging et site web", "speranza-cafe": "Identité et visuels de campagne en arabe", "one-space": "Identité de marque et papeterie" },
    proof: <>Récemment : une identité pour {speranza("Speranza Café")}, de l&apos;emballage jusqu&apos;à Instagram, un site de recrutement pour {crit("CRIT Tunisie")}, en ligne aujourd&apos;hui, et un système doré pour {oneSpace("ONE SPACE")}, utilisé sur ses cartes, son papier à en-tête et ses documents clients.</>,
    index: "Autres projets", allWork: "Tous les projets et services",
    biz: { title: "Pour les entreprises", text: "Une identité de marque qui fonctionne en arabe et en caractères latins, puis un site construit dessus par la même personne. Rien ne se perd entre designer et développeur.", brand: "Identité de marque", web: "Sites web" },
    ngo: { title: "Pour les ONG et les programmes jeunesse", text: "Ateliers d'une demi-journée, programmes en plusieurs sessions et formations de formateurs. Chacun part d'une analyse des besoins et est animé par un formateur certifié CNFCPP.", link: "Formation et facilitation" },
    portraitAlt: "Dhia parle au micro devant un mur de zelliges bleus",
    process: {
      heading: "Comment se passe un projet",
      steps: [
        { title: "Appel gratuit", text: "On clarifie votre objectif, votre public, et si je suis la bonne personne pour ce projet.", time: "30 minutes" },
        { title: "Brief et devis écrit", text: "Périmètre, calendrier et prix sur papier : vous savez ce que vous allez recevoir.", time: "Avant tout démarrage" },
        { title: "Design, développement, retours", text: "Vous voyez le travail prendre forme et on l'affine ensemble jusqu'à la livraison.", time: "2 à 4 semaines pour une identité, 2 à 8 pour un site" },
      ],
    },
  },
  ar: {
    h1: "أصمّم هويات بصرية بالعربية والفرنسية للشركات التونسية، وأبني الموقع الذي يحملها.",
    sub: "وأقدّم أيضاً ورشات ودورات تدريب مدرّبين للجمعيات وبرامج الشباب، بالعربية والفرنسية والإنجليزية.",
    seeWork: "شاهد الأعمال",
    covers: { "best-dates-fruits": "تغليف وموقع ويب", "speranza-cafe": "هوية بصرية وتصاميم حملات بالعربية", "one-space": "هوية بصرية وقرطاسية" },
    proof: <>مؤخراً: هوية لـ {speranza("Speranza Café")} تمتد من التغليف إلى إنستغرام، وموقع توظيف لـ {crit("CRIT Tunisie")} يعمل اليوم على الإنترنت، ونظام ذهبي لـ {oneSpace("ONE SPACE")} مستخدم على بطاقاتها وأوراقها الرسمية ووثائق عملائها.</>,
    index: "مشاريع أخرى", allWork: "كل الأعمال والخدمات",
    biz: { title: "للشركات", text: "هوية بصرية تعمل بالعربية واللاتينية، ثم موقع يبنيه عليها الشخص نفسه. لا شيء يضيع بين المصمم والمطوّر.", brand: "الهوية البصرية", web: "مواقع الويب" },
    ngo: { title: "للجمعيات وبرامج الشباب", text: "ورشات نصف يوم، وبرامج متعددة الجلسات، وتدريب مدرّبين. يبدأ كل منها بتحليل للاحتياجات ويقدّمه مدرّب معتمد من CNFCPP.", link: "التدريب والتيسير" },
    portraitAlt: "ضياء يتحدث في الميكروفون أمام جدار من الزليج الأزرق",
    process: {
      heading: "كيف يسير المشروع",
      steps: [
        { title: "مكالمة مجانية", text: "نوضّح هدفك وجمهورك، وهل أنا الشخص المناسب لهذا المشروع.", time: "30 دقيقة" },
        { title: "موجز وعرض سعر مكتوب", text: "نطاق العمل والجدول الزمني والسعر على الورق، لتعرف ما ستستلمه.", time: "قبل بدء أي عمل" },
        { title: "تصميم وتطوير ومراجعات", text: "تتابع العمل وهو يتشكّل، ونحسّنه معاً حتى التسليم.", time: "من أسبوعين إلى 4 أسابيع للهوية، ومن أسبوعين إلى 8 للموقع" },
      ],
    },
  },
}

/** Best Dates first on the index would repeat a cover above it. */
const INDEX_SLUGS = ["traveltodo-campaign", "crit-tunisie", "tafani-travel", "meetup-pro", "digimytch"]

function Cover({ slug, caption, className, aspect, sizes, priority }: { slug: keyof typeof COPY.en.covers; caption: string; className?: string; aspect: string; sizes: string; priority?: boolean }) {
  const { language } = useLanguage()
  const cover = workCovers[slug]
  return (
    <LLink href={`/work/${slug}`} className={`group block ${className ?? ""}`}>
      <span className={`shot block ${aspect}`}>
        <Image src={cover.src} alt={cover.alt[language]} fill priority={priority} quality={85} sizes={sizes} className="object-cover" style={{ objectPosition: cover.focus }} />
      </span>
      <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="font-display text-[1.25rem] font-semibold leading-snug decoration-1 underline-offset-[0.25em] group-hover:underline">{workBySlug(slug)!.title}</span>
        <span className="meta">{caption}</span>
      </span>
    </LLink>
  )
}

export default function HomePageClient() {
  const { t, language } = useLanguage()
  const c = COPY[language]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        {/* Name, then the offer, then the work, all in the first screen. */}
        <div className="wrap pt-[calc(var(--header-h)+8px)]">
          <NameLockup />
          <div className="grid12 mt-1 items-end pb-12 lg:pb-14">
            <h1 className="!text-[clamp(1.75rem,3.35vw,3.125rem)] !leading-[1.14] ![text-wrap:pretty] rtl:!leading-[1.4] lg:col-span-8">{c.h1}</h1>
            <div className="lg:col-span-4 lg:ps-6">
              <p className="max-w-[42ch] text-muted-foreground">{c.sub}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-green">{t("bookFreeConsultation")}</a>
                <span className="meta">{t("openForProjects")}</span>
              </div>
            </div>
          </div>
        </div>

        <section aria-label={c.seeWork} id="work">
          <div className="wrap grid12 !gap-y-12">
            <Cover slug="best-dates-fruits" caption={c.covers["best-dates-fruits"]} className="lg:col-span-7" aspect="aspect-[4/3] lg:aspect-auto lg:h-[min(46vw,640px)]" sizes="(min-width: 900px) 58vw, 100vw" priority />
            <Cover slug="speranza-cafe" caption={c.covers["speranza-cafe"]} className="lg:col-span-5" aspect="aspect-[4/5] lg:aspect-auto lg:h-[min(46vw,640px)]" sizes="(min-width: 900px) 42vw, 100vw" />
            <Cover slug="one-space" caption={c.covers["one-space"]} className="lg:col-span-12" aspect="aspect-[4/3] lg:aspect-[2/1]" sizes="(min-width: 1440px) 1320px, 100vw" />
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="max-w-[30em] text-[clamp(1.375rem,2.6vw,2.25rem)] leading-[1.4] [text-wrap:pretty]">{c.proof}</p>
          </div>
        </section>

        <section aria-labelledby="index-heading" className="pb-[clamp(72px,9.5vw,144px)]">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 id="index-heading">{c.index}</h2>
              <LLink href="/designer" className="link">{c.allWork}</LLink>
            </div>
            <WorkIndex projects={INDEX_SLUGS.map((s) => workBySlug(s)!)} />
          </div>
        </section>

        {/* Two doors: who is this for. */}
        <section className="bg-muted">
          <div className="wrap grid12 items-stretch !gap-y-0 lg:!gap-x-0">
            <div className="shot -mx-[var(--gutter)] aspect-[4/5] sm:aspect-[16/10] lg:col-span-5 lg:me-0 lg:aspect-auto lg:min-h-[720px]">
              <Image src="/images/trainer/moment-keynote.jpg" alt={c.portraitAlt} fill sizes="(min-width: 900px) 45vw, 100vw" className="object-cover object-[50%_20%]" />
            </div>
            <div className="flex flex-col justify-center py-14 lg:col-span-6 lg:col-start-7 lg:py-20">
              <div>
                <h2>{c.biz.title}</h2>
                <p className="mt-4 max-w-[48ch] text-muted-foreground">{c.biz.text}</p>
                <p className="mt-4 flex flex-wrap gap-x-7">
                  <LLink href="/designer" className="link inline-flex min-h-11 items-center">{c.biz.brand}</LLink>
                  <LLink href="/developer" className="link inline-flex min-h-11 items-center">{c.biz.web}</LLink>
                </p>
              </div>
              <div className="mt-12 border-t border-foreground/20 pt-12">
                <h2>{c.ngo.title}</h2>
                <p className="mt-4 max-w-[48ch] text-muted-foreground">{c.ngo.text}</p>
                <p className="mt-4"><LLink href="/trainer" className="link inline-flex min-h-11 items-center">{c.ngo.link}</LLink></p>
              </div>
            </div>
          </div>
        </section>

        <HomeQuotes ids={["yassine", "youssef", "amir"]} />
        <div className="rule wrap !max-w-none !px-0" />
        <ProcessLines heading={c.process.heading} steps={c.process.steps} />
      </main>
      <Footer />
    </div>
  )
}
