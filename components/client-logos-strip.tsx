"use client"

import { useLanguage } from "@/components/language-provider"
import { organizations } from "@/lib/organization-logos"

const HEADING = { en: "Trained, facilitated or designed with", fr: "Formation, facilitation ou design avec", ar: "تدريب أو تيسير أو تصميم مع" } as const

/** Partner organisations as a sentence-like list: readable, crawlable, static.
 *  Replaces the looping strip of logos on white tiles. */
export default function ClientLogosStrip() {
  const { language } = useLanguage()
  return (
    <section aria-labelledby="orgs-heading" className="pb-[clamp(72px,9.5vw,144px)]">
      <div className="wrap grid12">
        <h2 id="orgs-heading" className="h-sm text-muted-foreground lg:col-span-3 lg:pt-2">{HEADING[language]}</h2>
        <ul dir="ltr" className="flex flex-wrap gap-x-[0.35em] text-[clamp(1.125rem,1.7vw,1.5rem)] leading-[1.6] rtl:justify-end lg:col-span-9">
          {organizations.map((name, i) => (
            <li key={name}>{name}{i < organizations.length - 1 ? "," : "."}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
