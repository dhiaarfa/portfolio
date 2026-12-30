"use client"

/**
 * /designer in look E (Dec 2026). Same copy and i18n keys as before; only
 * the layout changed: a light desk hero (a printed Speranza poster with
 * Mohamed's polaroid clipped to it and design objects around), case
 * studies as folders like the home, editorial rows for services, process
 * and the journey. Styles: app/styles/e-designer.css (.ed-).
 */

import { Link } from "@/components/locale-link"
import Image from "next/image"
import { ArrowRight, Gift } from "lucide-react"
import { designExperience, certifications as profileCertifications, localizedExperience, localizedCertification } from "@/lib/profile"
import { siteConfig } from "@/lib/site-config"
import { featuredWorkProjects, curatedGallery, categoryKey, localizedWork, type GalleryItem } from "@/lib/work"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import ToolsStackSection from "@/components/tools-stack-section"
import MarketingSection, { SplitHeading } from "@/components/marketing-section"
import ResourcesInsightsStrip from "@/components/resources-insights-strip"
import SectionIndex from "@/components/section-index"
import { useState } from "react"
import type React from "react"
import { useLanguage } from "@/components/language-provider"
import TrackFaq from "@/components/track-faq"
import { fromPrice } from "@/lib/pricing"
import { requestQuote } from "@/lib/contact-interest"

const SECTION_INDEX = [
  { id: "case-studies", labelKey: "secCaseStudies" },
  { id: "gallery", labelKey: "secGallery" },
  { id: "services", labelKey: "secServices" },
  { id: "process", labelKey: "secProcess" },
  { id: "contact-form", labelKey: "secContact" },
]

/** Real design clients, all with case studies or gallery work on this page
 *  (lib/work.ts, data/projects.ts). Brand names are not translated. */
const DESIGN_BRANDS = [
  "Youth Impact",
  "Speranza Café",
  "Tafani Travel",
  "ONE SPACE",
  "CRIT Tunisie",
  "Nakkla",
  "MeetUp Pro",
  "TravelTodo",
]

/** Each brand row: a real piece of the work and, where there is one, its case study */
const BRAND_ROWS: Record<string, { img: string; slug?: string }> = {
  "Youth Impact": { img: "/images/projects/2026/youth-01.jpg", slug: "youth-impact" },
  "Speranza Café": { img: "/images/speranza-pasta.jpg", slug: "speranza-cafe" },
  "Tafani Travel": { img: "/images/tafani-white-png.png", slug: "tafani-travel" },
  "ONE SPACE": { img: "/images/projects/2026/onespace-01.jpg", slug: "one-space" },
  "CRIT Tunisie": { img: "/images/projects/crit/home.png", slug: "crit-tunisie" },
  "Nakkla": { img: "/images/projects/nakkla-boxes.jpg" },
  "MeetUp Pro": { img: "/images/projects/2026/meetup-02.jpg", slug: "meetup-pro" },
  "TravelTodo": { img: "/images/billboard-48x14-ft-mockup-3.jpeg", slug: "traveltodo-campaign" },
}

const howWeWork = [
  { step: "01", titleKey: "howWeWorkStep1Title", descKey: "howWeWorkStep1Desc" },
  { step: "02", titleKey: "howWeWorkStep2Title", descKey: "howWeWorkStep2Desc" },
  { step: "03", titleKey: "howWeWorkStep3Title", descKey: "howWeWorkStep3Desc" },
  { step: "04", titleKey: "howWeWorkStep4Title", descKey: "howWeWorkStep4Desc" },
]

const galleryTitle = (item: GalleryItem, lang: string) =>
  (lang === "fr" ? item.titleFr : lang === "ar" ? item.titleAr : undefined) ?? item.title

const packages = [
  {
    nameKey: "packageBrandIdentityName",
    descKey: "packageBrandIdentityDesc",
    includeKeys: ["packageBrandIdentityInclude1", "packageBrandIdentityInclude2", "packageBrandIdentityInclude3", "packageBrandIdentityInclude4"],
    priceId: "brandIdentity",
  },
  {
    nameKey: "packageSocialName",
    descKey: "packageSocialDesc",
    includeKeys: ["packageSocialInclude1", "packageSocialInclude2", "packageSocialInclude3", "packageSocialInclude4"],
    priceId: "socialTemplates",
  },
  {
    nameKey: "packageLogoName",
    descKey: "packageLogoDesc",
    includeKeys: ["packageLogoInclude1", "packageLogoInclude2", "packageLogoInclude3", "packageLogoInclude4"],
    priceId: "logo",
  },
  {
    nameKey: "packageBilingualName",
    descKey: "packageBilingualDesc",
    includeKeys: ["packageBilingualInclude1", "packageBilingualInclude2", "packageBilingualInclude3", "packageBilingualInclude4"],
    priceId: "bilingualIdentity",
  },
] as const

const categories = ["All", "Brand Identity", "Social Media", "Logo Design", "Packaging"] as const
const categoryLabelKeys: Record<(typeof categories)[number], string> = {
  All: "categoryAll",
  "Brand Identity": "categoryBrandIdentity",
  "Social Media": "categorySocialMedia",
  "Logo Design": "categoryLogoDesign",
  Packaging: "categoryPackaging",
}

/* Desk objects around Mohamed's photo: [file, x, y, rotation, width at
   desktop, phone x, phone y]. Real cut-outs plus the tools he works in. */
const OBJECTS = [
  ["pantone", "0%", "5%", "-10deg", 140, "0%", "2%"],
  ["paintbrush", "9%", "36%", "-26deg", 46, "6%", "34%"],
  ["camera-polaroid", "0%", "68%", "6deg", 170, "0%", "68%"],
  ["clapper", "75%", "66%", "7deg", 150, "72%", "70%"],
  ["filmstrip", "89%", "11%", "9deg", 80, "86%", "12%"],
  ["app-pr", "29%", "1%", "-7deg", 56, "28%", "0%"],
  ["app-ae", "47%", "-1%", "6deg", 46, "46%", "-1%"],
  ["app-ai", "66%", "2%", "-9deg", 50, "64%", "1%"],
  ["app-ps", "84%", "35%", "8deg", 66, "84%", "36%"],
  ["app-meta", "88%", "53%", "-5deg", 46, "86%", "54%"],
  ["app-instagram", "22%", "86%", "-8deg", 54, "24%", "88%"],
  ["app-claude", "42%", "92%", "-6deg", 40, "42%", "93%"],
  ["app-facebook", "58%", "88%", "7deg", 46, "58%", "90%"],
  ["app-googleads", "90%", "86%", "-4deg", 50, "88%", "88%"],
] as const

/* Folder colours, same family as the home's project folders */
const FOLDER = [
  ["#f6c98b", "linear-gradient(160deg,#fde1a8,#f7b977)"],
  ["#c9ef6d", "linear-gradient(160deg,#e9fb9f,#c6ec5e)"],
  ["#a9d6e8", "linear-gradient(160deg,#cdeaf2,#a9d3e6)"],
  ["#f6b9d6", "linear-gradient(160deg,#fcd5e6,#f4aacb)"],
  ["#d9cdf6", "linear-gradient(160deg,#ebe4fb,#cfc1f3)"],
  ["#f3e3c3", "linear-gradient(160deg,#fbf1dc,#efdcb4)"],
]
/* More real pieces of each project peeking out of its folder */
const MORE_IMAGES: Record<string, string[]> = {
  "speranza-cafe": ["/images/speranza-pasta.jpg", "/images/speranza-benna.jpg"],
  "walmart-no-catch": ["/images/projects/2026/walmart-16.jpg", "/images/projects/2026/walmart-07.jpg"],
  "el-backstory": ["/images/projects/2026/elb-12.jpg", "/images/projects/2026/elb-18.jpg"],
  "tafani-window-seat": ["/images/projects/2026/tafani-07.jpg", "/images/projects/2026/tafani-12.jpg"],
  "youth-impact": ["/images/projects/2026/youth-11.jpg", "/images/projects/2026/youth-15.jpg"],
  "one-space": ["/images/projects/2026/onespace-18.jpg", "/images/projects/2026/onespace-11.jpg"],
  "meetup-pro": ["/images/projects/2026/meetup-16.jpg", "/images/projects/2026/meetup-09.jpg"],
  "traveltodo-campaign": ["/images/affiche-traveltodo.jpg"],
}

export default function DesignerPageClient() {
  const { t, language } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All")
  // Design case studies only: featuredWorkProjects() also returns the three
  // web projects (DigiMyTech, CRIT site, BDF site).
  const featured = featuredWorkProjects().filter((p) => p.kind === "design")
  const workExperience = designExperience.slice(0, 3)
  const certifications = profileCertifications.filter((c) =>
    ["graphic-design", "hubspot", "inco"].includes(c.id)
  )

  const filteredGallery =
    activeCategory === "All"
      ? curatedGallery
      : curatedGallery.filter((p) => p.category === activeCategory)

  return (
    <div className="ed w-full min-h-screen">
      <Navbar />
      <SectionIndex items={SECTION_INDEX} />

      <main id="main-content" className="w-full pt-0">
        {/* 1. Hero: light, a designer's desk beside the headline */}
        <section className="ed-wrap ed-hero" aria-labelledby="ed-h1">
          <div className="ed-hero-text">
            <p className="ed-mono">{t("designerHeroLabel")}</p>
            <h1 id="ed-h1" className="ed-h1">
              <SplitHeading text={t("designerHeroHeadline")} mark="loop" />
            </h1>
            <p className="ed-lede">{t("designerHeroSubtext")}</p>
            <div className="ed-btns">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="he-pill">
                {t("designerBtnStartProject")}
              </a>
              <a href="#case-studies" className="he-pill he-ghost">
                {t("designerBtnSeeSelectedWork")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </a>
            </div>
            <div className="ed-quiet">
              <Link href="/freebies?category=design">
                <Gift className="h-4 w-4" aria-hidden />
                {t("designerBtnGetFreeTemplates")}
              </Link>
              {/* French clients expect to ask for a "devis" before booking a
                  call; French pages only. */}
              {language === "fr" && (
                <a href="#contact-form">
                  {t("requestQuote")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                </a>
              )}
            </div>
          </div>

          <div className="ed-desk" aria-hidden>
            <figure className="ed-polaroid">
              <span className="ed-clip" />
              <Image src="/images/photos/dhia-main.png" alt="" width={600} height={640} priority sizes="(max-width: 760px) 50vw, 300px" />
            </figure>
            {OBJECTS.map(([src, x, y, r, w, mx, my], i) => (
              <span key={src}>
                <Image
                  className={`ed-obj${src.startsWith("app-") ? " ed-app" : ""}`}
                  src={`/img/e/${src}.webp`}
                  alt=""
                  width={src.startsWith("app-") ? 256 : 640}
                  height={src.startsWith("app-") ? 256 : 640}
                  sizes={src.startsWith("app-") ? "80px" : "210px"}
                  style={{ ["--x" as string]: x, ["--y" as string]: y, ["--mx" as string]: mx, ["--my" as string]: my, ["--w" as string]: w, ["--i" as string]: i, rotate: r }}
                />
              </span>
            ))}
          </div>
        </section>

        {/* 2. Brands I've designed for */}
        <section aria-labelledby="designer-brands" className="ed-wrap">
          <div className="ed-brands">
            <p id="designer-brands" className="ed-mono">{t("designerBrandsLabel")}</p>
            <ul className="ed-bidx">
              {DESIGN_BRANDS.map((name) => {
                const row = BRAND_ROWS[name]
                const p = row?.slug ? featuredWorkProjects().find((w) => w.slug === row.slug) : undefined
                const inner = (
                  <>
                    <span className="ed-bidx-name">{name}</span>
                    {p && <span className="ed-bidx-cat">{t(categoryKey(p.category))}</span>}
                    {row && <Image src={row.img} alt="" width={220} height={160} sizes="220px" className="ed-bidx-img" />}
                    {row?.slug && <ArrowRight className="ed-bidx-go h-4 w-4 rtl:rotate-180" aria-hidden />}
                  </>
                )
                return (
                  <li key={name}>
                    {row?.slug ? <Link href={`/work/${row.slug}`} className="ed-bidx-row">{inner}</Link> : <span className="ed-bidx-row">{inner}</span>}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* 3. Case studies as folders */}
        <section id="case-studies" className="ed-board">
          <div className="ed-wrap">
            <p className="ed-mono">{t("designerCaseStudiesLabel")}</p>
            <h2 className="ed-h2"><SplitHeading text={t("designerCaseStudiesHeading")} /></h2>
            <p className="ed-lede">{t("designerCaseStudiesIntro")}</p>
            <div className="ed-folders">
              {featured.map((project, i) => {
                const lw = localizedWork(project, language)
                const more = MORE_IMAGES[project.slug] ?? []
                return (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="ed-fold"
                    style={{ ["--b" as string]: FOLDER[i % 6][0], ["--f" as string]: FOLDER[i % 6][1] }}
                  >
                    <span className="ed-back" />
                    <span className="ed-ftab" dir="ltr">_{project.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/_$/, "")}</span>
                    <span className="ed-spill" aria-hidden>
                      <Image src={project.cardImage} alt="" width={480} height={360} sizes="(max-width: 760px) 50vw, 220px" className="ed-s1" />
                      {more.map((src, k) => (
                        <Image key={src} src={src} alt="" width={360} height={300} sizes="160px" className={`ed-s${k + 2}`} />
                      ))}
                    </span>
                    <span className="ed-front">
                      <span className="ed-ptag">
                        {t(categoryKey(project.category))} · {project.concept ? t("galleryConceptBadge") : project.own ? (language === "fr" ? "Projet personnel" : language === "ar" ? "مشروعي الخاص" : "Own project") : t("caseClientBadge")}
                      </span>
                      <span className="ed-pname">{lw.title}</span>
                      <span className="ed-desc">{lw.outcome}</span>
                      <span className="ed-ex">{lw.excerpt}</span>
                      <span className="ed-meta">{lw.role} · {lw.timeline}</span>
                      <span className="ed-more">{t("designerViewCaseStudy")}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden /></span>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4. Full gallery: breadth right after depth */}
        {/* Motion & video: EL BACKSTORY reels, short muted loops */}
        <section id="motion" className="ed-wrap ed-sec" aria-labelledby="ed-motion">
          <h2 id="ed-motion" className="ed-h2"><b>EL BACKSTORY</b> <span>{language === "fr" ? "des reels d'explication géopolitique" : language === "ar" ? "ريلز تشرح الجغرافيا السياسية" : "geopolitical explainer reels"}</span></h2>
          <p className="ed-lede">{language === "fr" ? "Une série de reels en darija tunisienne pour Instagram : recherche, script, voix, motion design et montage, du premier document au rendu final." : language === "ar" ? "سلسلة ريلز بالدارجة التونسية على إنستغرام: بحث، كتابة، تعليق صوتي، موشن ديزاين ومونتاج، من أول وثيقة إلى النسخة النهائية." : "A series of reels in Tunisian Darija for Instagram: research, script, voice, motion design and editing, from the first document to the final render."}</p>
          <div className="ed-reels">
            {[1, 2, 3, 4].map((n) => (
              <video key={n} className="ed-reel" src={`/media/elbackstory/eb-${n}.mp4`} poster={`/media/elbackstory/eb-${n}.jpg`} muted loop playsInline autoPlay preload="none" aria-hidden />
            ))}
          </div>
          <p className="ed-reel-links">
            <span>{language === "fr" ? "Voir sur" : language === "ar" ? "شاهد على" : "Watch on"}</span>
            {[["Instagram", "https://www.instagram.com/elbackstory/"], ["YouTube", "https://www.youtube.com/@dhiaarfa"], ["TikTok", "https://www.tiktok.com/@elbackstory"]].map(([n, h]) => (
              <a key={n} className="ed-reel-link" href={h} target="_blank" rel="noopener noreferrer">{n}</a>
            ))}
          </p>
        </section>

        <section id="gallery" className="ed-wrap ed-sec">
          <p className="ed-mono">{t("designerPortfolioLabel")}</p>
          <h2 className="ed-h2"><SplitHeading text={t("designerPortfolioHeading")} /></h2>
          <div className="ed-chips scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className="ed-chip"
              >
                {t(categoryLabelKeys[cat])}
                <span dir="ltr">{cat === "All" ? curatedGallery.length : curatedGallery.filter((p) => p.category === cat).length}</span>
              </button>
            ))}
          </div>
          {/* Masonry: each piece keeps its own proportions */}
          <div className="ed-masonry">
            {filteredGallery.map((project) => {
              const href = project.workSlug ? `/work/${project.workSlug}` : project.externalUrl ?? siteConfig.behance
              const internal = !!project.workSlug
              const Wrapper = internal ? Link : "a"
              const linkProps = internal
                ? { href }
                : { href, target: "_blank" as const, rel: "noopener noreferrer" as const }

              return (
                <Wrapper key={project.title} {...linkProps} className="ed-tile group">
                  <Image src={project.image} alt={galleryTitle(project, language)} width={0} height={0} className="h-auto w-full" sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw" />
                  {project.concept && <span className="ed-concept">{t("galleryConceptBadge")}</span>}
                  <span className="ed-cap">
                    <b>{galleryTitle(project, language)}</b>
                    <span>{internal ? t("caseStudyLabel") : t("galleryBehanceLabel")}</span>
                  </span>
                </Wrapper>
              )
            })}
          </div>
          <a href={siteConfig.behance} target="_blank" rel="noopener noreferrer" className="ed-textlink">
            <span>{t("designerSeeFullArchive")}</span><ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </a>
        </section>

        {/* 5. Marketing & strategy */}
        <MarketingSection />

        {/* 6. Services / packages as editorial rows */}
        <section id="services" className="ed-wrap ed-sec">
          <p className="ed-mono">{t("designerServicesLabel")}</p>
          <h2 className="ed-h2"><SplitHeading text={t("designerServicesHeading")} /></h2>
          <ol className="ed-rows">
            {packages.map((pkg, i) => (
              <li key={pkg.nameKey} className="ed-row">
                <span className="ed-num" dir="ltr">0{i + 1}</span>
                <div>
                  <h3 className="ed-h3">{t(pkg.nameKey)}</h3>
                  <p className="ed-p">{t(pkg.descKey)}</p>
                </div>
                <ul className="ed-incl">
                  {pkg.includeKeys.map((itemKey) => (
                    <li key={itemKey}>{t(itemKey)}</li>
                  ))}
                </ul>
                <div className="ed-price">
                  <p>{fromPrice(pkg.priceId, language)}</p>
                  <a href="#contact-form" onClick={() => requestQuote(pkg.priceId)}>
                    {t("designerStartProjectArrow")}
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. How we work: four steps on one track, drawn as you scroll */}
        <section id="process" className="ed-wrap ed-sec">
          <div className="ed-flow">
            <h2 className="ed-h2"><SplitHeading text={t("designerProcessHeading")} mark="swash" /></h2>
            <ol className="ed-track">
              {howWeWork.map((step, i) => (
                <li key={step.step} style={{ ["--i" as string]: i } as React.CSSProperties}>
                  <span className="ed-node" aria-hidden><i /></span>
                  <span className="ed-num" dir="ltr">{step.step}</span>
                  <h3 className="ed-h3">{t(step.titleKey)}</h3>
                  <p className="ed-p">{t(step.descKey)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. Journey + certifications: a tidy two-column list */}
        <section className="ed-wrap ed-sec">
          <div className="ed-two">
            <div>
              <p className="ed-mono">{t("designerExperienceLabel")}</p>
              <h2 className="ed-h2 ed-h2-s">{t("designerExperienceHeading")}</h2>
              <ul className="ed-list">
                {workExperience.map((job) => {
                  const lj = localizedExperience(job, language)
                  return (
                    <li key={job.company}>
                      <div>
                        <p className="ed-li-t">{lj.role}</p>
                        <p className="ed-li-s">{lj.company}</p>
                      </div>
                      <span className="ed-li-y">{lj.period}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div>
              <p className="ed-mono">{t("designerCredentialsLabel")}</p>
              <h2 className="ed-h2 ed-h2-s">{t("designerCredentialsHeading")}</h2>
              <ul className="ed-list">
                {certifications.map((cert) => {
                  const lc = localizedCertification(cert, language)
                  return (
                    <li key={cert.title}>
                      <div>
                        <p className="ed-li-t">{lc.title}</p>
                        <p className="ed-li-s">{lc.issuer}</p>
                      </div>
                      <span className="ed-li-y" dir="ltr">{lc.year}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Only the design-relevant slice of the full stack lives here. */}
        <ToolsStackSection compact groups={["design", "ai"]} />

        <ResourcesInsightsStrip focus="design" className="bg-section-tint" />

        <TrackFaq track="design" />

        <section id="contact-form" className="ed-wrap ed-sec ed-contact">
          <div className="ed-contact-head">
            <h2 className="ed-h2"><SplitHeading text={t("designerContactHeading")} /></h2>
            <p className="ed-lede">{t("designerContactSubtext")}</p>
          </div>
          <ContactForm />
        </section>
      </main>

      <Footer variant="design" />
    </div>
  )
}
