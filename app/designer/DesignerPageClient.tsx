"use client"

import Image from "next/image"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import { ContactSection } from "@/components/contact-form"
import ToolsStackSection from "@/components/tools-stack-section"
import ResourcesInsightsStrip from "@/components/resources-insights-strip"
import ProcessLines from "@/components/how-we-work-section"
import OfferRows from "@/components/offer-rows"
import TrackFaq from "@/components/track-faq"
import { LLink } from "@/components/l-link"
import { useLanguage } from "@/components/language-provider"
import { siteConfig } from "@/lib/site-config"
import { curatedGallery, localizedWork, workBySlug } from "@/lib/work"
import { NATURE_LABEL, natureOf, workCovers } from "@/lib/work-covers"

const COPY = {
  en: {
    sub: "I build the system behind the brand: logo, colours, type, social templates, packaging and print. In Arabic and Latin, for cafés, travel agencies and product brands.",
    web: "Websites", webText: "Designed and built by the same person.", webLink: "How I build websites",
    concepts: "Concepts", conceptsText: "Self-initiated pieces, made to explore an idea. No client was involved.",
    servicesText: "Starting prices in dinars for Tunisia and in euros for clients abroad. The written quote follows a free call.",
    start: "Start a project",
  },
  fr: {
    sub: "Je construis le système derrière la marque : logo, couleurs, typographie, modèles pour les réseaux, packaging et print. En arabe et en caractères latins, pour des cafés, des agences de voyage et des marques de produits.",
    web: "Sites web", webText: "Conçus et développés par la même personne.", webLink: "Comment je construis un site",
    concepts: "Concepts", conceptsText: "Des pièces personnelles, faites pour explorer une idée. Aucun client n'était impliqué.",
    servicesText: "Prix de départ en dinars pour la Tunisie et en euros pour l'étranger. Le devis écrit suit un appel gratuit.",
    start: "Démarrer un projet",
  },
  ar: {
    sub: "أبني النظام الذي يقف خلف العلامة: الشعار والألوان والخطوط وقوالب التواصل والتغليف والمطبوعات، بالعربية واللاتينية، للمقاهي ووكالات السفر وعلامات المنتجات.",
    web: "مواقع الويب", webText: "يصمّمها ويبنيها الشخص نفسه.", webLink: "كيف أبني المواقع",
    concepts: "تصوّرات", conceptsText: "أعمال شخصية أنجزتها لاستكشاف فكرة، دون عميل.",
    servicesText: "أسعار ابتدائية بالدينار لتونس وباليورو للعملاء في الخارج. يأتي عرض السعر المكتوب بعد مكالمة مجانية.",
    start: "ابدأ مشروعاً",
  },
} as const

/** Uneven on purpose: each cover gets the space its picture asks for. */
const DESIGN = [
  { slug: "speranza-cafe", span: "lg:col-span-5", aspect: "aspect-[4/5]" },
  { slug: "one-space", span: "lg:col-span-7", aspect: "aspect-[4/5] lg:aspect-auto lg:h-full" },
  { slug: "traveltodo-campaign", span: "lg:col-span-8", aspect: "aspect-[4/3]" },
  { slug: "tafani-travel", span: "lg:col-span-4", aspect: "aspect-[4/3] lg:aspect-auto lg:h-full" },
  { slug: "best-dates-fruits", span: "lg:col-span-7", aspect: "aspect-[7/5]" },
  { slug: "meetup-pro", span: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-auto lg:h-full" },
] as const
const WEB = ["crit-tunisie", "digimytch"] as const

const packages = [
  { key: "packageBilingual", priceId: "bilingualIdentity" },
  { key: "packageBrandIdentity", priceId: "brandIdentity" },
  { key: "packageLogo", priceId: "logo" },
  { key: "packageSocial", priceId: "socialTemplates" },
] as const

function Case({ slug, span, aspect, priority }: { slug: string; span: string; aspect: string; priority?: boolean }) {
  const { language } = useLanguage()
  const project = workBySlug(slug)!
  const cover = workCovers[slug]
  const lw = localizedWork(project, language)
  return (
    <article className={span}>
      <LLink href={`/work/${slug}`} className="group flex h-full flex-col">
        <span className="block grow">
          <span className={`shot block ${aspect} ${cover.contain ? "!bg-white" : ""}`}>
            <Image src={cover.src} alt={cover.alt[language]} fill priority={priority} quality={85} sizes="(min-width: 1024px) 60vw, 100vw" className={cover.contain ? "object-contain p-[14%]" : "object-cover"} style={{ objectPosition: cover.focus }} />
          </span>
        </span>
        <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6">
          <h3 className="decoration-1 underline-offset-[0.25em] group-hover:underline">{lw.title}</h3>
          <span className="meta">{NATURE_LABEL[natureOf(project)][language]}</span>
        </span>
        <span className="mt-1 block min-h-[3.2em] max-w-[56ch] text-muted-foreground">{lw.outcome}</span>
      </LLink>
    </article>
  )
}

export default function DesignerPageClient() {
  const { t, language } = useLanguage()
  const c = COPY[language]
  const concepts = curatedGallery.filter((g) => g.concept)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <header className="wrap page-top">
          <div className="grid12 items-end pb-12 lg:pb-16">
            <h1 className="lg:col-span-7">{t("designerHeroHeadline")}</h1>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-[44ch] text-muted-foreground">{c.sub}</p>
              <a href="#contact-form" className="btn-green mt-6">{c.start}</a>
            </div>
          </div>
        </header>

        <section id="case-studies" aria-labelledby="cases-heading" className="wrap">
          <h2 id="cases-heading" className="sr-only">{t("designerCaseStudiesHeading")}</h2>
          <div className="grid12 !gap-y-14 lg:!gap-y-20">
            {DESIGN.map((d, i) => <Case key={d.slug} {...d} priority={i < 2} />)}
          </div>
        </section>

        <section aria-labelledby="web-heading" className="wrap section">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <h2 id="web-heading">{c.web}</h2>
              <p className="mt-3 text-muted-foreground">{c.webText}</p>
            </div>
            <LLink href="/developer" className="link inline-flex min-h-11 items-center">{c.webLink}</LLink>
          </div>
          <div className="grid12 !gap-y-14">
            {WEB.map((slug) => <Case key={slug} slug={slug} span="lg:col-span-6" aspect="aspect-[16/10]" />)}
          </div>
        </section>

        <section id="services" aria-labelledby="services-heading" className="bg-muted section">
          <div className="wrap">
            <div className="grid12 mb-10 items-end lg:mb-14">
              <h2 id="services-heading" className="lg:col-span-7">{t("designerServicesHeading")}</h2>
              <p className="max-w-[46ch] text-muted-foreground lg:col-span-5">{c.servicesText}</p>
            </div>
            <OfferRows
              offers={packages.map(({ key, priceId }) => ({
                name: t(`${key}Name`),
                text: t(`${key}Desc`),
                includes: [1, 2, 3, 4].map((n) => t(`${key}Include${n}`)),
                priceId,
              }))}
            />
          </div>
        </section>

        <ProcessLines id="process" heading={t("designerProcessHeading")} steps={[1, 2, 3, 4].map((n) => ({ title: t(`howWeWorkStep${n}Title`), text: t(`howWeWorkStep${n}Desc`) }))} />

        <section id="gallery" aria-labelledby="concepts-heading" className="pb-[clamp(72px,9.5vw,144px)]">
          <div className="wrap">
            <div className="grid12 mb-10 items-end">
              <h2 id="concepts-heading" className="lg:col-span-7">{c.concepts}</h2>
              <p className="max-w-[46ch] text-muted-foreground lg:col-span-5">{c.conceptsText}</p>
            </div>
            {/* Behance links come back once each concept's own project URL is
                known; they all pointed at the profile page. */}
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
              {concepts.map((g) => {
                const title = (language === "fr" ? g.titleFr : language === "ar" ? g.titleAr : undefined) ?? g.title
                return (
                  <li key={g.title}>
                    <div className="shot aspect-square"><Image src={g.image} alt={title} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" /></div>
                    <p className="mt-3 font-semibold">{title}</p>
                    <p className="meta">{NATURE_LABEL.concept[language]}</p>
                  </li>
                )
              })}
            </ul>
            <p className="mt-8"><a href={siteConfig.behance} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">{t("designerSeeFullArchive")}</a></p>
          </div>
        </section>

        <ToolsStackSection groups={["design"]} />
        <ResourcesInsightsStrip focus="design" />
        <div className="rule" />
        <TrackFaq track="design" />
        <ContactSection heading={t("designerContactHeading")} text={t("designerContactSubtext")} service="design" />
      </main>
      <Footer cta={false} />
    </div>
  )
}
