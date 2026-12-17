"use client"

import Image from "next/image"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import { ContactSection } from "@/components/contact-form"
import DevPricing from "@/components/dev-pricing"
import ResourcesInsightsStrip from "@/components/resources-insights-strip"
import ToolsStackSection from "@/components/tools-stack-section"
import TrackFaq from "@/components/track-faq"
import { LLink } from "@/components/l-link"
import { useLanguage } from "@/components/language-provider"
import { localizedWork, workBySlug } from "@/lib/work"
import { NATURE_LABEL, natureOf, workCovers } from "@/lib/work-covers"
import { localizedOtherDevProject, otherDevProjects } from "@/lib/dev-projects"

/** One full-width screen and its phone version per project, no laptop or
 *  browser frames. */
const PROJECTS = [
  { slug: "best-dates-fruits", desktop: "/images/bdaf-thumbnail.png", mobile: "/images/mobile-previews/best-dates-fruits.png" },
  { slug: "crit-tunisie", desktop: "/images/crit-screenshots/homepage.png", mobile: "/images/mobile-previews/crit-tunisie.png" },
  { slug: "digimytch", desktop: "/images/projects/digimytch/kanban.png", mobile: "/images/mobile-previews/digimytch.png" },
] as const

const COPY = {
  en: {
    start: "Start a project", cv: "CV (PDF)", projects: "Sites and apps", live: "Live site", story: "Case study", mobile: "phone version", desktop: "desktop version",
    other: "Also built", photoAlt: "Dhia working on a laptop in a classroom",
    how: "How I build", howText: "What you can check, and where.",
    points: [
      ["Design and code by one person", "The layout you approve is the layout that ships. I design it, then build it in React and Next.js."],
      ["Three languages, properly", "Arabic pages are laid out right to left, with their own type and spacing, not a mirrored copy. This site is the example: switch the language at the top."],
      ["Checked before every release", "For this site, every change runs through automatic checks before it goes online: code rules, a full build, page tests, and Lighthouse scores for accessibility and search."],
      ["Phone first", "Pages are designed at phone width before desktop. The phone screens above are real captures of the live sites."],
    ],
  },
  fr: {
    start: "Démarrer un projet", cv: "CV (PDF)", projects: "Sites et applications", live: "Site en ligne", story: "Étude de cas", mobile: "version mobile", desktop: "version ordinateur",
    other: "Aussi réalisés", photoAlt: "Dhia travaille sur un ordinateur portable dans une salle de classe",
    how: "Comment je travaille", howText: "Ce que vous pouvez vérifier, et où.",
    points: [
      ["Design et code par une seule personne", "La maquette que vous validez est celle qui est mise en ligne. Je la conçois, puis je la développe en React et Next.js."],
      ["Trois langues, pour de vrai", "Les pages en arabe sont mises en page de droite à gauche, avec leur typographie et leurs espacements, pas une copie en miroir. Ce site en est l'exemple : changez de langue en haut."],
      ["Vérifié avant chaque mise en ligne", "Pour ce site, chaque modification passe des contrôles automatiques avant d'être publiée : règles de code, compilation complète, tests des pages, et scores Lighthouse pour l'accessibilité et le référencement."],
      ["Mobile d'abord", "Les pages sont conçues à la largeur d'un téléphone avant l'ordinateur. Les écrans mobiles ci-dessus sont de vraies captures des sites en ligne."],
    ],
  },
  ar: {
    start: "ابدأ مشروعاً", cv: "السيرة الذاتية (PDF)", projects: "مواقع وتطبيقات", live: "الموقع المباشر", story: "دراسة الحالة", mobile: "نسخة الهاتف", desktop: "نسخة الحاسوب",
    other: "أعمال أخرى", photoAlt: "ضياء يعمل على حاسوب محمول في قاعة دراسة",
    how: "كيف أعمل", howText: "ما يمكنك التحقق منه، وأين.",
    points: [
      ["التصميم والبرمجة بيد واحدة", "التصميم الذي توافق عليه هو الذي يُنشر. أصمّمه ثم أبنيه بـ React وNext.js."],
      ["ثلاث لغات كما يجب", "الصفحات العربية مصمّمة من اليمين إلى اليسار بخطوطها ومسافاتها، لا نسخة معكوسة. هذا الموقع مثال: غيّر اللغة من الأعلى."],
      ["فحص قبل كل إصدار", "في هذا الموقع يمر كل تعديل بفحوص آلية قبل نشره: قواعد الكود، وبناء كامل، واختبارات للصفحات، ونتائج Lighthouse لسهولة الوصول ومحركات البحث."],
      ["الهاتف أولاً", "تُصمَّم الصفحات بعرض الهاتف قبل الحاسوب. شاشات الهاتف أعلاه لقطات حقيقية من المواقع المنشورة."],
    ],
  },
} as const

export default function DeveloperPageClient() {
  const { t, language } = useLanguage()
  const c = COPY[language]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <header className="wrap page-top">
          <div className="grid12 items-end">
            <div className="lg:col-span-7 lg:pb-4">
              <h1 className="h-lg">{t("devHeroHeadlinePart1")} {t("devHeroHeadlinePart2")}</h1>
              <p className="lead mt-7 max-w-[34em] text-muted-foreground">{t("devHeroSubtext")}</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
                <a href="#contact-form" className="btn-green">{c.start}</a>
                <a href="#pricing" className="btn-outline">{t("servicePackageDevTitle")}: {language === "en" ? "prices" : language === "fr" ? "tarifs" : "الأسعار"}</a>
              </p>
            </div>
            <div className="shot aspect-[4/5] lg:col-span-4 lg:col-start-9">
              <Image src="/images/photos/dhia-laptop-classroom.jpg" alt={c.photoAlt} fill priority sizes="(min-width: 1024px) 430px, 100vw" className="object-cover object-[55%_50%]" />
            </div>
          </div>
        </header>

        <section id="projects" aria-labelledby="projects-heading" className="wrap section">
          <h2 id="projects-heading" className="mb-10 lg:mb-14">{c.projects}</h2>
          <div className="space-y-20 lg:space-y-28">
            {PROJECTS.map(({ slug, desktop, mobile }) => {
              const project = workBySlug(slug)!
              const lw = localizedWork(project, language)
              const year = workCovers[slug].year
              return (
                <article key={slug}>
                  <LLink href={`/work/${slug}`} className="grid grid-cols-[minmax(0,3.35fr)_minmax(0,1fr)] items-start gap-3 sm:gap-6" aria-label={`${lw.title}: ${c.story}`}>
                    <span className="shot block aspect-[16/10] border border-border">
                      <Image src={desktop} alt={`${lw.title}, ${c.desktop}`} fill sizes="(min-width: 1440px) 1000px, 75vw" className="object-cover object-left-top" />
                    </span>
                    <span className="shot block aspect-[10/21] border border-border">
                      <Image src={mobile} alt={`${lw.title}, ${c.mobile}`} fill sizes="(min-width: 1440px) 300px, 24vw" className="object-cover object-top" />
                    </span>
                  </LLink>
                  <div className="grid12 mt-6 !gap-y-3">
                    <div className="lg:col-span-4">
                      <h3 className="!text-[clamp(1.375rem,2vw,1.75rem)]">{lw.title}</h3>
                      <p className="meta">{NATURE_LABEL[natureOf(project)][language]}{year ? `, ${year}` : ""}</p>
                    </div>
                    <p className="max-w-[56ch] text-muted-foreground lg:col-span-5">{lw.outcome}</p>
                    <p className="flex gap-x-6 lg:col-span-3 lg:justify-end">
                      <LLink href={`/work/${slug}`} className="link inline-flex min-h-11 items-center lg:min-h-0 lg:items-start">{c.story}</LLink>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center lg:min-h-0 lg:items-start">{c.live}</a>
                    </p>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="grid12 mt-24">
            <h2 className="lg:col-span-4">{c.other}</h2>
            <ul className="rows lg:col-span-8">
              {otherDevProjects.map((p) => localizedOtherDevProject(p, language)).map((p) => (
                <li key={p.title} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h3>{p.title}</h3>
                    {p.liveUrl ? (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">{c.live}<span className="sr-only">: {p.title}</span></a>
                    ) : (
                      <span className="meta">{p.status}</span>
                    )}
                  </div>
                  <p className="mt-2 max-w-[66ch] text-muted-foreground">{p.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="how-heading" className="bg-muted section">
          <div className="wrap grid12">
            <div className="lg:col-span-4">
              <h2 id="how-heading">{c.how}</h2>
              <p className="mt-3 text-muted-foreground">{c.howText}</p>
            </div>
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
              {c.points.map(([title, text]) => (
                <div key={title}>
                  <dt className="font-display text-[1.1875rem] font-semibold leading-snug">{title}</dt>
                  <dd className="mt-2 max-w-[44ch] text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <DevPricing />
        <ToolsStackSection groups={["frontend", "backend", "ai"]} />
        <ResourcesInsightsStrip focus="development" />
        <div className="rule" />
        <TrackFaq track="development" />
        <ContactSection heading={t("devContactHeading")} text={t("devContactSubtext")} service="development" />
      </main>
      <Footer cta={false} />
    </div>
  )
}
