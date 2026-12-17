"use client"

import { useLanguage } from "@/components/language-provider"
import { fromPrice, type PriceId } from "@/lib/pricing"
import { requestQuote } from "@/lib/contact-interest"

export type Offer = {
  name: string
  text: string
  /** Second line: format, audience. */
  note?: string
  includes?: string[]
  priceId: PriceId
}

const QUOTE = { en: "Request a quote", fr: "Demander un devis", ar: "اطلب عرض سعر" } as const

/** Services as a price list: name, what it is and includes, starting price.
 *  "Request a quote" fills the contact form on the same page. */
export default function OfferRows({ offers }: { offers: Offer[] }) {
  const { language } = useLanguage()
  return (
    <ul className="rows">
      {offers.map((o) => (
        <li key={o.name} className="grid12 !gap-y-3 py-8">
          <h3 className="lg:col-span-4">{o.name}</h3>
          <div className="lg:col-span-5">
            <p className="max-w-[54ch]">{o.text}</p>
            {o.note && <p className="meta mt-2 max-w-[60ch]">{o.note}</p>}
            {o.includes && <p className="meta mt-2 max-w-[60ch]">{o.includes.join(language === "ar" ? "، " : ", ")}.</p>}
          </div>
          <div className="lg:col-span-3 lg:text-end">
            <p className="tnum">{fromPrice(o.priceId, language)}</p>
            <a href="#contact-form" onClick={() => requestQuote(o.priceId)} className="link inline-flex min-h-11 items-center text-sm">
              {QUOTE[language]}<span className="sr-only">: {o.name}</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  )
}
