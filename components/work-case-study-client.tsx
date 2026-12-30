"use client"

import { Link } from "@/components/locale-link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import WorkCaseStudyBody, { dimsOf } from "@/components/work-case-study-body"
import DevCaseStudyVisuals from "@/components/dev-case-study-visuals"
import { useLanguage } from "@/components/language-provider"
import { categoryKey, localizedWork, workProjects, type WorkProject } from "@/lib/work"
import type { WorkContentLocale } from "@/lib/work-content"
import { siteConfig } from "@/lib/site-config"

type Props = {
  slug: string
  project: WorkProject
  content: Record<WorkContentLocale, string>
  nextProject: WorkProject | null
}

/* Same colour pairs as the home's project folders */
const FOLDER = [
  ["#f6c98b", "linear-gradient(160deg,#fde1a8,#f7b977)"],
  ["#c9ef6d", "linear-gradient(160deg,#e9fb9f,#c6ec5e)"],
  ["#a9d6e8", "linear-gradient(160deg,#cdeaf2,#a9d3e6)"],
  ["#f6b9d6", "linear-gradient(160deg,#fcd5e6,#f4aacb)"],
  ["#d9cdf6", "linear-gradient(160deg,#ebe4fb,#cfc1f3)"],
  ["#f3e3c3", "linear-gradient(160deg,#fbf1dc,#efdcb4)"],
]

/* A second picture that spills out of the next-project folder */
const SPILL: Record<string, string> = {
  "speranza-cafe": "/images/speranza-benna.jpg",
  "one-space": "/images/projects/2026/onespace-18.jpg",
  "walmart-no-catch": "/images/projects/2026/walmart-16.jpg",
  "el-backstory": "/images/projects/2026/elb-12.jpg",
  "tafani-window-seat": "/images/projects/2026/tafani-07.jpg",
  "youth-impact": "/images/projects/2026/youth-11.jpg",
  "tafani-travel": "/img/e/camera-polaroid.webp",
  "meetup-pro": "/images/projects/2026/meetup-16.jpg",
  "traveltodo-campaign": "/images/affiche-traveltodo.jpg",
  digimytch: "/images/projects/digimytch/dashboard.png",
  "crit-tunisie": "/projects/crit-tunisie-brand.png",
  "best-dates-fruits": "/images/bdaf-screenshots/products.png",
}

/* Dev projects: two more real screens from the project, pinned beside the main one */
const DEV_PRINTS: Record<string, string[]> = {
  digimytch: ["/images/projects/digimytch/dashboard.png", "/images/projects/digimytch/kanban.png"],
  "crit-tunisie": ["/images/projects/crit/jobs.png", "/images/projects/crit/services.png"],
  "best-dates-fruits": ["/images/bdaf-screenshots/products.png", "/images/bdaf-screenshots/fruits.png"],
}

type Obj = { src: string; w: number; h: number; tag?: string; cls: string; print?: boolean }

function heroObjects(project: WorkProject, categoryLabel: string): Obj[] {
  if (project.kind === "dev") {
    return (DEV_PRINTS[project.slug] ?? []).map((src, i) => {
      const [w, h] = dimsOf(src)
      return { src, w, h, cls: i === 0 ? "ew-o1" : "ew-o2", print: true }
    })
  }
  const out: Obj[] = []
  if (project.category === "Social Media") out.push({ src: "/img/e/camera-polaroid.webp", w: 640, h: 468, tag: categoryLabel, cls: "ew-o1" })
  else out.push({ src: "/img/e/pantone.webp", w: 640, h: 489, tag: categoryLabel, cls: "ew-o1" })
  if (project.tools.includes("Illustrator")) out.push({ src: "/img/e/app-ai.webp", w: 256, h: 256, tag: "Illustrator", cls: "ew-o2 ew-app" })
  if (project.tools.includes("Photoshop")) out.push({ src: "/img/e/app-ps.webp", w: 256, h: 256, tag: "Photoshop", cls: "ew-o3 ew-app" })
  return out
}

const pad = (n: number) => String(n).padStart(2, "0")
const tabName = (s: string) => `_${s.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/_$/, "")}`

export default function WorkCaseStudyClient({ slug, project, content, nextProject }: Props) {
  const { t, language } = useLanguage()
  const lw = localizedWork(project, language)
  const bodyContent = content[language] ?? content.en
  const isDev = project.kind === "dev"
  const category = t(categoryKey(project.category))
  const [hw, hh] = dimsOf(project.heroImage)
  const objects = heroObjects(project, category)
  const roleParts = lw.role.split(" · ").filter(Boolean)

  const next = nextProject ? localizedWork(nextProject, language) : null
  const nextIdx = nextProject ? Math.max(0, workProjects.findIndex((p) => p.slug === nextProject.slug)) : 0
  const nextSpill = nextProject ? SPILL[nextProject.slug] : undefined

  return (
    <div className="min-h-screen ew">
      <Navbar />
      <main id="main-content" className="ew-main">
        <article>
          {/* Opening: light, name large, the piece shown as a printed object */}
          <header className="ew-wrap ew-hero">
            <div className="ew-intro">
              <Link href={isDev ? "/developer#projects" : "/designer#case-studies"} className="ew-back">
                {isDev ? t("workBackToDev") : t("workBackToDesign")}
              </Link>
              <p className="ew-mono ew-kicker">
                <span className="ew-dot" aria-hidden />
                {category}
                {project.concept ? " · Concept" : ""}
                {lw.metrics ? ` · ${lw.metrics}` : ""}
              </p>
              <h1 className="ew-h1">{lw.title}</h1>
              <p className="ew-sum">{lw.clientLine}</p>
              <ul className="ew-chips">
                {roleParts.map((r) => (
                  <li key={r}>{r}</li>
                ))}
                <li className="ew-chip-time">{lw.timeline}</li>
              </ul>
              <p className="ew-out">
                <span className="ew-mono">{t("workOutcomeLabel")}</span> {lw.outcome}
              </p>
              {isDev && (project.liveUrl || project.repoUrl) && (
                <div className="ew-btns">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="ew-pill">
                      {t("devLiveDemo")} <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="ew-pill ew-ghost">
                      {t("devGithubLabel")} <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className={`ew-stage${isDev ? " ew-stage--dev" : ""}`}>
              <div className="ew-print" style={{ ["--r" as string]: (hw / hh).toFixed(3) }}>
                {isDev ? (
                  <span className="ew-bar" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <span className="ew-tape" aria-hidden />
                )}
                <Image
                  src={project.heroImage}
                  alt={lw.title}
                  width={hw}
                  height={hh}
                  priority
                  sizes="(max-width: 900px) 92vw, 520px"
                />
              </div>
              {objects.map((o, i) => (
                <span key={o.src} className={`ew-obj ${o.cls}`} style={{ ["--i" as string]: i }} aria-hidden>
                  <Image
                    src={o.src}
                    alt=""
                    width={o.w}
                    height={o.h}
                    sizes={o.print ? "180px" : o.cls.includes("ew-app") ? "84px" : "170px"}
                    className={o.print ? "ew-oprint" : undefined}
                  />
                  <span className="ew-otag" dir="ltr">
                    {o.tag ?? ""}
                  </span>
                </span>
              ))}
            </div>
          </header>

          <div className="ew-wrap">
            {isDev && <DevCaseStudyVisuals slug={slug} />}

            <WorkCaseStudyBody content={bodyContent} />

            {/* Stack and where to see the full project */}
            <div className="ew-row ew-stack">
              {project.tools.length > 0 && <p className="ew-mono ew-stack-l">{t("workStackLabel")}</p>}
              <div className="ew-stack-r">
                <ul className="ew-chips">
                  {project.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <div className="ew-btns">
                  {isDev ? (
                    <>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="ew-pill">
                          {t("workVisitLiveSite")}
                        </a>
                      )}
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="ew-pill ew-ghost">
                          {t("workViewOnGithub")}
                        </a>
                      )}
                    </>
                  ) : (
                    <a href={project.behanceUrl ?? siteConfig.behance} target="_blank" rel="noopener noreferrer" className="ew-pill">
                      {t("workFullProjectBehance")}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {nextProject && next && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="ew-next"
                style={{ ["--b" as string]: FOLDER[nextIdx % 6][0], ["--f" as string]: FOLDER[nextIdx % 6][1] }}
              >
                <span className="ew-nback" aria-hidden />
                <span className="ew-ntab" aria-hidden>
                  <bdi>{tabName(nextProject.title)}</bdi>
                </span>
                <span className="ew-nspill" aria-hidden>
                  <Image src={nextProject.cardImage} alt="" {...sizeProps(nextProject.cardImage)} sizes="260px" className="ew-ns1" />
                  {nextSpill && (
                    <Image
                      src={nextSpill}
                      alt=""
                      {...sizeProps(nextSpill)}
                      sizes="200px"
                      className={`ew-ns2${nextSpill.startsWith("/img/e/") ? " ew-ns-obj" : ""}`}
                    />
                  )}
                </span>
                <span className="ew-nfront">
                  <span className="ew-ptag">{t("workNextProject")}</span>
                  <span className="ew-nname">
                    {next.title} <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden />
                  </span>
                  <span className="ew-ndesc">{next.excerpt}</span>
                </span>
              </Link>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}

function sizeProps(src: string) {
  const [width, height] = dimsOf(src)
  return { width, height }
}
