"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { pickTestimonials, testimonialText } from "@/lib/testimonials"

const COPY = {
  en: { heading: "What people say after working with me", prev: "Previous", next: "Next", of: "of", original: "Read it on LinkedIn" },
  fr: { heading: "Ce qu'en disent ceux qui ont travaillé avec moi", prev: "Précédent", next: "Suivant", of: "sur", original: "Voir sur LinkedIn" },
  ar: { heading: "ماذا يقول من عملوا معي", prev: "السابق", next: "التالي", of: "من", original: "اقرأها على LinkedIn" },
} as const

/** One quote at a time, set large; the name is the small line under it. */
export default function HomeQuotes({ ids }: { ids: string[] }) {
  const { t, language } = useLanguage()
  const [i, setI] = useState(0)
  const items = pickTestimonials({ ids })
  if (!items.length) return null
  const c = COPY[language]
  const item = items[i]
  const text = testimonialText(item, language)
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length)

  return (
    <section id="testimonials" aria-labelledby="quotes-heading" className="section">
      <div className="wrap grid12">
        <h2 id="quotes-heading" className="h-sm text-muted-foreground lg:col-span-3 lg:pt-2">{c.heading}</h2>
        <div className="lg:col-span-9">
          {/* Fixed minimum so switching quotes does not move the page. */}
          <figure className="flex min-h-[20rem] flex-col justify-between sm:min-h-[15rem]" aria-live="polite">
            <blockquote lang={text.translated ? language : item.originalLang} className="max-w-[34em] text-[clamp(1.375rem,2.1vw,1.75rem)] leading-[1.45]">
              {text.quote}
            </blockquote>
            <figcaption className="mt-8">
              <span className="block font-semibold">{text.name}</span>
              <span className="meta block">{text.relation}</span>
              <span className="meta block">
                <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="link !font-normal">{c.original}</a>, <span className="tnum">{item.date.slice(0, 4)}</span>
                {text.translated ? ` (${t("testimonialTranslated")})` : ""}
              </span>
            </figcaption>
          </figure>
          {items.length > 1 && (
            <div className="mt-6 flex items-center gap-6">
              <button type="button" onClick={() => go(-1)} className="link min-h-11">{c.prev}</button>
              <button type="button" onClick={() => go(1)} className="link min-h-11">{c.next}</button>
              <span className="meta tnum">{i + 1} {c.of} {items.length}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
