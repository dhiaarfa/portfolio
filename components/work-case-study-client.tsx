"use client"

import Image from "next/image"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import WorkCaseStudyBody from "@/components/work-case-study-body"
import DevCaseStudyVisuals from "@/components/dev-case-study-visuals"
import { LLink } from "@/components/l-link"
import { useLanguage } from "@/components/language-provider"
import { categoryKey, localizedWork, type WorkProject } from "@/lib/work"
import { NATURE_LABEL, natureOf, workCovers } from "@/lib/work-covers"
import type { WorkContentLocale } from "@/lib/work-content"

type Props = {
  slug: string
  project: WorkProject
  content: Record<WorkContentLocale, string>
  nextProject: WorkProject | null
}

const FACTS = {
  en: { role: "Role", discipline: "Discipline", duration: "Duration", year: "Year", type: "Type", team: "Team", tools: "Tools", solo: "Solo", live: "Visit the live site", next: "Next project" },
  fr: { role: "Rôle", discipline: "Discipline", duration: "Durée", year: "Année", type: "Type", team: "Équipe", tools: "Outils", solo: "Seul", live: "Voir le site en ligne", next: "Projet suivant" },
  ar: { role: "الدور", discipline: "المجال", duration: "المدة", year: "السنة", type: "النوع", team: "الفريق", tools: "الأدوات", solo: "إنجاز فردي", live: "زيارة الموقع", next: "المشروع التالي" },
} as const

/**
 * Case-study template (Dec 2026 audit): title and outcome, one cover, a facts
 * row, then the story with headings in the margin. Facts that are not on
 * record (year, team) are left out instead of guessed.
 */
export default function WorkCaseStudyClient({ slug, project, content, nextProject }: Props) {
  const { t, language } = useLanguage()
  const lw = localizedWork(project, language)
  const cover = workCovers[slug]
  const f = FACTS[language]
  const isDev = project.kind === "dev"

  // timeline holds a duration ("4 weeks") for most projects and a date or a
  // placeholder for the others, where `year` says it better.
  const facts: [string, string][] = [
    [f.role, lw.role.replaceAll(" · ", ", ")],
    [f.discipline, t(categoryKey(project.category))],
    cover.year ? [f.year, cover.year] : [f.duration, lw.timeline],
    [f.type, NATURE_LABEL[natureOf(project)][language]],
    ...(slug === "digimytch" ? ([[f.team, f.solo]] as [string, string][]) : []),
    [f.tools, project.tools.join(", ")],
  ]
  // Best Dates is listed as an undated client project.
  const shown = facts.filter(([k, v]) => !(k === f.duration && /client|عميل/i.test(v)))

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <article>
          <header className="wrap page-top">
            <div className="grid12 items-end pb-10 lg:pb-14">
              <h1 className="lg:col-span-7">{lw.title}</h1>
              <p className="lead max-w-[34em] lg:col-span-5">{lw.outcome}</p>
            </div>
          </header>

          <div className="wrap">
            {cover.pair ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-6">
                {[cover, cover.pair].map((img) => (
                  <div key={img.src} className="shot aspect-[4/5]">
                    <Image src={img.src} alt={img.alt[language]} fill priority quality={85} sizes="(min-width: 1440px) 650px, 50vw" className="object-cover object-top" />
                  </div>
                ))}
              </div>
            ) : (
              <div className={`shot aspect-[4/3] lg:aspect-[2/1] ${cover.contain ? "!bg-white" : ""}`}>
                <Image
                  src={cover.src}
                  alt={cover.alt[language]}
                  fill
                  priority
                  quality={85}
                  sizes="(min-width: 1440px) 1320px, 100vw"
                  className={cover.contain ? "object-contain p-8 lg:p-16" : "object-cover"}
                  style={{ objectPosition: cover.focus }}
                />
              </div>
            )}

            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-border py-8 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr_1.5fr]">
              {shown.map(([k, v]) => (
                <div key={k}>
                  <dt className="meta">{k}</dt>
                  <dd className="text-sm">{v}</dd>
                </div>
              ))}
              {project.liveUrl && (
                <div className="col-span-full">
                  <dt className="sr-only">{f.live}</dt>
                  <dd><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">{f.live}</a></dd>
                </div>
              )}
            </dl>
          </div>

          <div className="wrap section">
            <WorkCaseStudyBody content={content[language] ?? content.en} skipImage={cover.src} />
          </div>

          {isDev && <DevCaseStudyVisuals slug={slug} />}
        </article>

        {nextProject && (
          <LLink href={`/work/${nextProject.slug}`} className="rule group block">
            <span className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-10 lg:py-14">
              <span className="text-muted-foreground">{f.next}</span>
              <span className="font-display text-[clamp(1.5rem,3.4vw,3rem)] font-semibold leading-tight decoration-1 underline-offset-[0.18em] group-hover:underline">
                {localizedWork(nextProject, language).title}
              </span>
            </span>
          </LLink>
        )}
      </main>
      <Footer variant={isDev ? "development" : "design"} />
    </div>
  )
}
