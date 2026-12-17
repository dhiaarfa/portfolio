"use client"

import Image from "next/image"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { LLink } from "@/components/l-link"
import { categoryKey, localizedWork, type WorkProject } from "@/lib/work"
import { NATURE_LABEL, natureOf, workCovers } from "@/lib/work-covers"

/**
 * Projects as rows: client, discipline, kind of work, year or duration. On
 * desktop the cover of the row under the pointer (or keyboard focus) shows in
 * the panel beside the list; on phones each row carries its own cover.
 */
export default function WorkIndex({ projects }: { projects: WorkProject[] }) {
  const { t, language } = useLanguage()
  const [active, setActive] = useState(0)

  return (
    <div className="grid12">
      <ul className="rows lg:col-span-8">
        {projects.map((project, i) => {
          const lw = localizedWork(project, language)
          const cover = workCovers[project.slug]
          return (
            <li key={project.slug} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <LLink
                href={`/work/${project.slug}`}
                className="group grid grid-cols-[88px_minmax(0,1fr)] items-center gap-x-5 py-4 sm:grid-cols-[120px_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_11rem_10rem_7rem] lg:py-5"
              >
                <span className="shot block aspect-square sm:aspect-[4/3] lg:hidden">
                  <Image src={cover.src} alt="" fill sizes="120px" className={cover.contain ? "bg-white object-contain p-2" : "object-cover"} style={{ objectPosition: cover.focus }} />
                </span>
                <span className="lg:contents">
                  <span className="block font-display text-[1.25rem] font-semibold leading-snug decoration-1 underline-offset-[0.25em] group-hover:underline lg:text-[1.5rem]">
                    {lw.title}
                  </span>
                  <span className="meta block">{t(categoryKey(project.category))}</span>
                  <span className="meta hidden lg:block">{NATURE_LABEL[natureOf(project)][language]}</span>
                  <span className="meta tnum hidden lg:block lg:text-end">{cover.year ?? lw.timeline}</span>
                </span>
              </LLink>
            </li>
          )
        })}
      </ul>

      <div className="hidden lg:col-span-4 lg:block" aria-hidden="true">
        <div className="shot sticky top-[calc(var(--header-h)+24px)] aspect-square">
          {projects.map((project, i) => {
            const cover = workCovers[project.slug]
            return (
              <Image
                key={project.slug}
                src={cover.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 430px, 1px"
                className={`!transition-opacity duration-300 ${cover.contain ? "bg-white object-contain p-10" : "object-cover"} ${i === active ? "opacity-100" : "opacity-0"}`}
                style={{ objectPosition: cover.focus }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
