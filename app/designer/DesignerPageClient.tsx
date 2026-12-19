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
  "Speranza Café",
  "Tafani Travel",
  "ONE SPACE",
  "CRIT Tunisie",
  "Nakkla",
  "MeetUp Pro",
  "TravelTodo",
]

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

/* Desk objects around the poster: [file, x, y, rotation, width at desktop,
   phone x, phone y, tag]. Tagged ones are numbered after the poster (01)
   and the polaroid (02); the app tiles carry no tag, like the home. */
const OBJECTS = [
  ["pantone", "0%", "21%", "-10deg", 150, "0%", "2%", "03"],
  ["camera-polaroid", "67%", "63%", "7deg", 206, "66%", "66%", "04"],
  ["filmstrip", "86%", "12%", "9deg", 86, "84%", "8%", "05"],
  ["app-ps", "83%", "44%", "8deg", 74, "84%", "44%", ""],
  ["app-ai", "73%", "1%", "-9deg", 50, "68%", "0%", ""],
  ["app-claude", "40%", "85%", "-6deg", 42, "40%", "91%", ""],
] as const

const LEGEND: Record<string, string[]> = {
  en: ["Speranza Café", "Mohamed", "Pantone cards", "Camera", "Film strip"],
  fr: ["Speranza Café", "Mohamed", "Nuancier Pantone", "Appareil photo", "Pellicule"],
  ar: ["Speranza Café", "محمد", "بطاقات ألوان", "كاميرا", "شريط سينما"],
}

/* Folder colours, same family as the home's project folders */
const FOLDER = [
  ["#f6c98b", "linear-gradient(160deg,#fde1a8,#f7b977)"],
  ["#c9ef6d", "linear-gradient(160deg,#e9fb9f,#c6ec5e)"],
  ["#a9d6e8", "linear-gradient(160deg,#cdeaf2,#a9d3e6)"],
  ["#f6b9d6", "linear-gradient(160deg,#fcd5e6,#f4aacb)"],
  ["#d9cdf6", "linear-gradient(160deg,#ebe4fb,#cfc1f3)"],
  ["#f3e3c3", "linear-gradient(160deg,#fbf1dc,#efdcb4)"],
]
/* A second real piece peeking out of each folder, where there is one */
const SECOND_IMAGE: Record<string, string> = {
  "speranza-cafe": "/images/speranza-pasta.jpg",
  "one-space": "/images/one-space-cards.jpg",
  "tafani-travel": "/img/e/camera-polaroid.webp",
  "meetup-pro": "/img/e/mic.webp",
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
  const legend = LEGEND[language] ?? LEGEND.en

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
              <SplitHeading text={t("designerHeroHeadline")} />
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
            <figure className="ed-poster">
              <span className="ed-tape" />
              <Image
                src="/images/speranza-pasta.jpg"
                alt=""
                width={600}
                height={800}
                priority
                sizes="(max-width: 760px) 50vw, 290px"
              />
              <span className="ed-tag ed-tag-in">(01)</span>
            </figure>
            <figure className="ed-polaroid">
              <span className="ed-clip" />
              <Image src="/images/photos/dhia-main.png" alt="" width={300} height={320} sizes="(max-width: 760px) 30vw, 160px" />
              <figcaption>Mohamed Dhia Arfa</figcaption>
              <span className="ed-tag ed-tag-in">(02)</span>
            </figure>
            {OBJECTS.map(([src, x, y, r, w, mx, my, tag], i) => (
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
                {tag && <span className="ed-tag" style={{ ["--x" as string]: x, ["--y" as string]: y, ["--mx" as string]: mx, ["--my" as string]: my }}>({tag})</span>}
              </span>
            ))}
            <p className="ed-legend">{legend.map((l, i) => <bdi key={l}>{i > 0 && " / "}(0{i + 1}) {l}</bdi>)}</p>
          </div>
        </section>

        {/* 2. Brands I've designed for */}
        <section aria-labelledby="designer-brands" className="ed-wrap">
          <div className="ed-brands">
            <p id="designer-brands" className="ed-mono">{t("designerBrandsLabel")}</p>
            <ul>
              {DESIGN_BRANDS.map((name) => (
                <li key={name}>{name}</li>
              ))}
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
                const second = SECOND_IMAGE[project.slug]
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
                      {second && <Image src={second} alt="" width={360} height={300} sizes="160px" className={`ed-s2${second.startsWith("/img/e/") ? " is-obj" : ""}`} />}
                    </span>
                    <span className="ed-front">
                      <span className="ed-ptag">
                        {t(categoryKey(project.category))} · {project.concept ? t("galleryConceptBadge") : t("caseClientBadge")}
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
            {t("designerSeeFullArchive")}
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

        {/* 7. How we work: a printed photo of Mohamed beside the four steps */}
        <section id="process" className="ed-wrap ed-sec">
          <div className="ed-process">
            <figure className="ed-print">
              <span className="ed-tape" />
              <Image
                src="/images/photos/dhia-hero-green.jpg"
                alt="Mohamed Dhia Arfa, designer"
                width={1729}
                height={910}
                sizes="(max-width: 900px) 92vw, 440px"
              />
            </figure>
            <div>
              {/* The named method, shared with /trainer. */}
              <p className="ed-mono">{t("methodName")}</p>
              <h2 className="ed-h2"><SplitHeading text={t("designerProcessHeading")} /></h2>
              <ol className="ed-steps">
                {howWeWork.map((step) => (
                  <li key={step.step}>
                    <span className="ed-num" dir="ltr">{step.step}</span>
                    <div>
                      <h3 className="ed-h3">{t(step.titleKey)}</h3>
                      <p className="ed-p">{t(step.descKey)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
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
