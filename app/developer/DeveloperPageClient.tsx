"use client"

import { MarkLast } from "@/components/scribble"
/**
 * /developer in look E (Dec 2026). Same copy and i18n keys as before; only
 * the layout changed: a light hero with a laptop showing a real client site,
 * Mohamed's photo printed as a polaroid and a few objects floating around it,
 * projects as clean browser frames on coloured stages, and editorial rows
 * with hairlines for the bridge, "What I build today" and prices.
 */

import { useState, type CSSProperties } from "react"
import { Link } from "@/components/locale-link"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import Image from "next/image"
import ContactForm from "@/components/contact-form"
import ResourcesInsightsStrip from "@/components/resources-insights-strip"
import { siteConfig } from "@/lib/site-config"
import { devWorkProjects, devCardTheme, localizedWork } from "@/lib/work"
import { otherDevProjects, localizedOtherDevProject } from "@/lib/dev-projects"
import { ExternalLink, Github, Download, ArrowRight, Gift, Images } from "lucide-react"
import ToolsStackSection from "@/components/tools-stack-section"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import { useLanguage } from "@/components/language-provider"
import DevPricing from "@/components/dev-pricing"
import TrackFaq from "@/components/track-faq"

// Real phone-width captures (390px viewport, Oct 2026) of each live client
// site, for the Desktop / Mobile toggle on its frame.
const MOBILE_PREVIEWS: Record<string, string> = {
  digimytch: "/images/mobile-previews/digimytch.png",
  "crit-tunisie": "/images/mobile-previews/crit-tunisie.png",
  "best-dates-fruits": "/images/mobile-previews/best-dates-fruits.png",
}

/* One soft stage colour per project, from the home folders' palette */
const STAGE = ["#cdeaf2", "#e9fb9f", "#fde1a8"]

const domain = (url?: string) => (url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "")
// Lines typed on the laptop's terminal
const TERM_LINES = [
  "$ npx create-next-app@latest client-site",
  "✓ TypeScript · Tailwind · App Router",
  "$ npm run build",
  "✓ Compiled successfully",
  "$ git push origin main",
  "✓ Deployed: ready in 38s",
]

// Code tiles around the laptop: languages and tools Mohamed builds with
const DEV_TILES = [
  ["app-claude", "84%", "4%", "84%", "0%", 60, "9deg"],
  ["app-typescript", "62%", "-2%", "62%", "-2%", 48, "7deg"],
  ["app-nextdotjs", "30%", "-5%", "34%", "-4%", 40, "-5deg"],
  ["app-react", "4%", "44%", "2%", "40%", 52, "-6deg"],
  ["app-javascript", "94%", "27%", "90%", "24%", 40, "-8deg"],
  ["app-html5", "72%", "84%", "74%", "86%", 46, "9deg"],
  ["app-tailwindcss", "47%", "90%", "48%", "92%", 38, "-4deg"],
] as const

const pos = (x: string, y: string, mx: string, my: string, i: number, r: string) =>
  ({ ["--x" as string]: x, ["--y" as string]: y, ["--mx" as string]: mx, ["--my" as string]: my, ["--i" as string]: i, rotate: r }) as CSSProperties

/** First part of a heading black, the rest grey (look E). Splits at " & ",
 *  a dash or ":" when there is one, else after the first half of the words. */
function Head({ text }: { text: string }) {
  const m = text.match(/^(.+?)(\s(?:&|—|–|-)\s.+|:\s.+)$/)
  if (m) return <><b>{m[1]}</b>{m[2]}</>
  const words = text.split(" ")
  if (words.length < 4) return <b>{text}</b>
  const cut = Math.ceil(words.length / 2)
  return <><b>{words.slice(0, cut).join(" ")}</b> {words.slice(cut).join(" ")}</>
}

export default function DeveloperPageClient() {
  const { t, language } = useLanguage()
  const projects = devWorkProjects()
  const [mobileView, setMobileView] = useState<Record<string, boolean>>({})
  // Which project's full screenshot pack is open in the lightbox (by slug).
  const [galleryOpen, setGalleryOpen] = useState<string | null>(null)
  const activeProject = projects.find((p) => p.slug === galleryOpen)
  const activeTheme = activeProject ? devCardTheme[activeProject.slug] : undefined
  const activeScreenshots =
    activeTheme?.screenshots?.length ? activeTheme.screenshots : activeProject ? [activeProject.cardImage] : []
  const bridgeItems = [
    { titleKey: "bridgeUiuxTitle", descKey: "bridgeUiuxDesc", proofKey: "bridgeUiuxProof", href: "/work/digimytch", external: false },
    { titleKey: "bridgeScalableTitle", descKey: "bridgeScalableDesc", proofKey: "bridgeScalableProof", href: "https://github.com/dhiaarfa/portfolio", external: true },
    { titleKey: "bridgePerfTitle", descKey: "bridgePerfDesc", proofKey: "bridgePerfProof", href: "/work/best-dates-fruits", external: false },
    { titleKey: "bridgeProtoTitle", descKey: "bridgeProtoDesc", proofKey: "bridgeProtoProof", href: "/work/best-dates-fruits", external: false },
  ]

  const capabilities = [
    { titleKey: "capResponsiveTitle", descKey: "capResponsiveDesc", tags: ["React", "Tailwind", "Framer Motion"], href: "/work/crit-tunisie", external: false },
    { titleKey: "capReactArchTitle", descKey: "capReactArchDesc", tags: ["TypeScript", "Next.js", "Component API"], href: "https://github.com/dhiaarfa/portfolio", external: true },
    { titleKey: "capAiTitle", descKey: "capAiDesc", tags: ["OpenRouter", "Supabase", "Next.js"], href: "/work/digimytch", external: false },
  ]

  return (
    <div className="ev w-full min-h-screen relative">
      <Navbar />

      <main id="main-content" className="w-full pt-0">
        {/* Hero: headline beside a laptop showing a live client site */}
        <section className="ev-wrap ev-hero" aria-labelledby="ev-h1">
          <div className="ev-hero-text">
            <h1 id="ev-h1" className="ev-h1">
              <b><MarkLast text={t("devHeroHeadlinePart1")} v="under" /></b> <span>{t("devHeroHeadlinePart2")}</span>
            </h1>
            <p className="ev-sub">{t("devHeroSubtext")}</p>
            <div className="ev-btns">
              <a href="#projects" className="ev-pill">{t("devBtnViewProjects")}<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden /></a>
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="ev-pill ev-ghost">
                <Github className="h-4 w-4" aria-hidden />
                {t("devBtnViewGithub")}
              </a>
            </div>
            <div className="ev-links">
              <Link href="/freebies?category=development">
                <Gift className="h-4 w-4" aria-hidden />
                {t("devBtnGetFreeChecklist")}
              </Link>
              <a href="#contact-form">
                {/* "Demander un devis" on French pages (inspiration brief). */}
                {language === "fr" ? `${t("requestQuote")} →` : t("devBtnLetsTalk")}
              </a>
              <a href={siteConfig.resumePdfUrl}>
                <Download className="h-3.5 w-3.5" aria-hidden />
                {t("downloadResumePdf")}
              </a>
            </div>
          </div>

          {/* The desk: laptop on CRIT Tunisie's live homepage, Mohamed's
              photo as a polaroid, the same site on a phone, his tools. */}
          <div className="ev-desk" aria-hidden>
            <div className="ev-lap">
              <Image src="/img/e/laptop-dhia.webp" alt="" width={1000} height={837} priority sizes="(max-width: 760px) 78vw, 500px" />
              <span className="ev-screen ev-term">
                <span className="ev-term-bar"><i /><i /><i /></span>
                {TERM_LINES.map((l, k) => (
                  <span key={k} className={`ev-tl${l.startsWith("$") ? " ev-cmd" : ""}`} style={{ ["--k" as string]: k, ["--n" as string]: l.length }}>{l}</span>
                ))}
                <span className="ev-caret" />
              </span>
            </div>
            <span className="ev-obj ev-pola" style={pos("-1%", "2%", "-2%", "0%", 0, "-7deg")}>
              <Image src="/images/photos/dhia-laptop-classroom.jpg" alt="" width={300} height={300} sizes="150px" />
            </span>
            <span className="ev-obj ev-cut ev-kb" style={pos("-3%", "66%", "-6%", "70%", 3, "-6deg")}>
              <Image src="/img/e/keyboard.webp" alt="" width={640} height={483} sizes="240px" />
            </span>
            {DEV_TILES.map(([src, x, y, mx, my, w, r], i) => (
              <span key={src} className="ev-obj ev-cut ev-tile" style={{ ...pos(x, y, mx, my, i + 4, r), ["--w" as string]: `${w}px` }}>
                <Image src={`/img/e/${src}.webp`} alt="" width={256} height={256} sizes="64px" />
              </span>
            ))}
          </div>
        </section>

        {/* Featured projects: browser frames on coloured stages */}
        <section id="projects" className="ev-wrap ev-sec" aria-labelledby="ev-projects">
          <p className="ev-mono">{t("devFeaturedLabel")}</p>
          <h2 id="ev-projects" className="ev-h2"><Head text={t("devFeaturedHeading")} /></h2>
          <p className="ev-lede">{t("devFeaturedIntro")}</p>

          <div className="ev-projects">
            {projects.map((project, i) => {
              const lw = localizedWork(project, language)
              const theme = devCardTheme[project.slug]
              const mobileSrc = MOBILE_PREVIEWS[project.slug]
              const showMobile = !!mobileSrc && !!mobileView[project.slug]
              const count = theme?.screenshots?.length ?? 1
              return (
                <article key={project.slug} className="ev-proj">
                  <div className="ev-stage" style={{ ["--st" as string]: STAGE[i % STAGE.length] } as CSSProperties}>
                    {mobileSrc && (
                      <div role="group" aria-label={t("devPreviewLabel")} className="ev-toggle">
                        {[false, true].map((mobile) => (
                          <button
                            key={String(mobile)}
                            type="button"
                            aria-pressed={showMobile === mobile}
                            onClick={() => setMobileView((v) => ({ ...v, [project.slug]: mobile }))}
                          >
                            {mobile ? t("devPreviewMobile") : t("devPreviewDesktop")}
                          </button>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setGalleryOpen(project.slug)}
                      aria-label={t("devViewScreensAriaLabel", { count, title: project.title })}
                      className="ev-shot"
                    >
                      {showMobile ? (
                        <span className="ev-phone ev-phone-lg">
                          <span className="ev-phone-in">
                            <Image src={mobileSrc!} alt={`${project.title}, mobile view`} width={390} height={844} sizes="190px" />
                          </span>
                        </span>
                      ) : (
                        <>
                        {(theme?.screenshots ?? []).filter((src) => src !== project.cardImage).slice(0, 2).map((src, k) => (
                          <span key={src} className={`ev-side ev-side-${k ? "b" : "a"}`} aria-hidden>
                            <span className="ev-bar"><i /><i /><i /></span>
                            <span className="ev-side-img"><Image src={src} alt="" fill sizes="240px" /></span>
                          </span>
                        ))}
                        <span className="ev-win">
                          <span className="ev-bar" dir="ltr"><i /><i /><i /><span>{domain(project.liveUrl)}</span></span>
                          <span className="ev-win-img">
                            <Image src={project.cardImage} alt={project.title} fill sizes="(max-width: 760px) 86vw, 560px" />
                          </span>
                        </span>
                        </>
                      )}
                      <span className="ev-view">
                        <Images className="h-3.5 w-3.5" aria-hidden />
                        {t("devViewScreensPill", { count })}
                      </span>
                    </button>
                  </div>

                  <div className="ev-info">
                    <p className="ev-mono">
                      {(language === "fr" ? theme?.tagFr : language === "ar" ? theme?.tagAr : theme?.tag) ?? "Web Dev"}
                    </p>
                    <h3 className="ev-ptitle">{lw.title}</h3>
                    {theme?.meta && (
                      <p className="ev-meta">
                        {(language === "fr" ? theme.metaFr : language === "ar" ? theme.metaAr : theme.meta).split(" | ").join(" / ")}
                      </p>
                    )}
                    {lw.metrics && <p className="ev-metric">{lw.metrics}</p>}
                    <p className="ev-text">{lw.excerpt}</p>
                    <p className="ev-stack" dir="ltr">{project.tools.join(" · ")}</p>
                    <p className="ev-outcome">{lw.outcome}</p>
                    <div className="ev-btns">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="ev-pill">
                          <ExternalLink className="h-4 w-4" aria-hidden />
                          {t("devLiveDemo")}
                        </a>
                      )}
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="ev-pill ev-ghost">
                          <Github className="h-4 w-4" aria-hidden />
                          {t("devGithubLabel")}
                        </a>
                      )}
                      <Link href={`/work/${project.slug}`} className="ev-more">
                        <span>{t("caseStudyLabel")}</span>
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Screenshot pack lightbox, one Dialog reused for every project. */}
          <Dialog open={!!galleryOpen} onOpenChange={(open) => !open && setGalleryOpen(null)}>
            <DialogContent
              showCloseButton
              className="max-w-3xl w-[calc(100%-2rem)] gap-0 overflow-hidden border-slate-800 bg-slate-950 p-0 sm:max-w-3xl"
            >
              {activeProject && (
                <>
                  <DialogTitle className="sr-only">{activeProject.title}, screenshots</DialogTitle>
                  <Carousel className="w-full" opts={{ loop: true }}>
                    <CarouselContent className="ml-0">
                      {activeScreenshots.map((src, idx) => (
                        <CarouselItem key={src} className="pl-0">
                          <div className="relative h-[55vh] w-full bg-slate-900 sm:h-[70vh]">
                            <Image
                              src={src}
                              alt={`${activeProject.title}, screenshot ${idx + 1} of ${activeScreenshots.length}`}
                              fill
                              className="object-contain"
                              sizes="(max-width: 768px) 100vw, 768px"
                              priority={idx === 0}
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    {activeScreenshots.length > 1 && (
                      <>
                        <CarouselPrevious className="left-3 border-slate-700 bg-slate-900/80 text-white hover:bg-slate-800 hover:text-white" />
                        <CarouselNext className="right-3 border-slate-700 bg-slate-900/80 text-white hover:bg-slate-800 hover:text-white" />
                      </>
                    )}
                  </Carousel>
                  <div className="flex items-center justify-between gap-3 border-t border-slate-800 px-5 py-3.5">
                    <div>
                      <p className="text-sm font-semibold text-white">{activeProject.title}</p>
                      <p className="text-xs text-slate-400">{t("devScreenshotsCount", { count: activeScreenshots.length })}</p>
                    </div>
                    {activeProject.liveUrl && (
                      <a href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline">
                        <ExternalLink className="h-3.5 w-3.5" />
                        {t("devLiveDemo")}
                      </a>
                    )}
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>

          {/* Other noteworthy: hairline rows */}
          <div className="ev-other">
            <h3 className="ev-mono ev-other-h">{t("devOtherNoteworthy")}</h3>
            <ul>
              {otherDevProjects.map((p) => localizedOtherDevProject(p, language)).map((p, i) => (
                <li key={p.title} className="ev-orow">
                  <div>
                    <p className="ev-oname">
                      {p.title}
                      {p.status && <span className="ev-status">{p.status}</span>}
                    </p>
                    <p className="ev-text">{p.excerpt}</p>
                  </div>
                  <p className="ev-stack" dir="ltr">{p.tech.join(" · ")}</p>
                  <div className="ev-oicons">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={t("devOpenLiveSiteAria", { title: p.title })} title={t("devLiveSiteTitle")}>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={t("devOpenGithubAria", { title: p.title })} title={t("devGithubLabel")}>
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ToolsStackSection compact groups={["frontend", "backend", "ai"]} />

        {/* Design-to-Development Bridge: four numbered claims, each with proof */}
        <section className="ev-wrap ev-sec" aria-labelledby="ev-bridge">
          <h2 id="ev-bridge" className="ev-h2"><Head text={t("devBridgeHeading")} /></h2>
          <p className="ev-lede">{t("devBridgeIntro")}</p>
          <ol className="ev-bridge">
            {bridgeItems.map((item, i) => (
              <li key={item.titleKey}>
                <h3 className="ev-rtitle">{t(item.titleKey)}</h3>
                <p className="ev-text">{t(item.descKey)}</p>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="ev-proof">
                    {t("devProofExternal", { proof: t(item.proofKey) })}
                  </a>
                ) : (
                  <Link href={item.href} className="ev-proof">
                    {t("devProofInternal", { proof: t(item.proofKey) })}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* What I build today: editorial rows */}
        <section className="ev-wrap ev-sec" aria-labelledby="ev-today">
          <h2 id="ev-today" className="ev-h2"><Head text={t("devBuildTodayHeading")} /></h2>
          <ul className="ev-rows">
            {capabilities.map((cap, i) => (
              <li key={cap.titleKey} className="ev-row">
                <h3 className="ev-rtitle">{t(cap.titleKey)}</h3>
                <div>
                  <p className="ev-text">{t(cap.descKey)}</p>
                  <p className="ev-stack" dir="ltr">{cap.tags.join(" · ")}</p>
                </div>
                {cap.external ? (
                  <a href={cap.href} target="_blank" rel="noopener noreferrer" className="ev-proof">{t("devSeeProofExternal")}</a>
                ) : (
                  <Link href={cap.href} className="ev-proof">{t("devSeeCaseStudyInternal")}</Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <ResourcesInsightsStrip focus="development" />

        <DevPricing />

        <TrackFaq track="development" />

        <section id="contact-form" className="ev-wrap ev-sec ev-contact" aria-labelledby="ev-contact">
          <div>
            <h2 id="ev-contact" className="ev-h2"><Head text={t("devContactHeading")} /></h2>
            <p className="ev-lede">{t("devContactSubtext")}</p>
          </div>
          <ContactForm defaultService="development" />
        </section>
      </main>

      <Footer variant="development" />
    </div>
  )
}
