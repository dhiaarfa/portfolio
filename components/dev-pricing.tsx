"use client"

import { useLanguage } from "@/components/language-provider"
import OfferRows from "@/components/offer-rows"
import type { PriceId } from "@/lib/pricing"

/**
 * Starting prices on /developer (Oct 2026). /designer shows them on its
 * package cards and /trainer on its offer cards; this page had no package
 * list, so the same "from" prices sit in one row above the FAQ. Amounts come
 * from lib/pricing.ts.
 */
type Lang = "en" | "fr" | "ar"

const ITEMS: { id: PriceId; name: Record<Lang, string>; desc: Record<Lang, string> }[] = [
  {
    id: "landingPage",
    name: { en: "Landing page", fr: "Page d'atterrissage", ar: "صفحة هبوط" },
    desc: { en: "1 to 3 sections for a launch, an event or a campaign.", fr: "1 à 3 sections pour un lancement, un événement ou une campagne.", ar: "من قسم إلى 3 أقسام لإطلاق أو فعالية أو حملة." },
  },
  {
    id: "showcaseSite",
    name: { en: "Showcase website", fr: "Site vitrine", ar: "موقع تعريفي" },
    desc: { en: "5 to 8 pages in one language, mobile-first, with a contact form.", fr: "5 à 8 pages dans une langue, pensé mobile, avec formulaire de contact.", ar: "من 5 إلى 8 صفحات بلغة واحدة، مصمم للهاتف أولاً، مع نموذج تواصل." },
  },
  {
    id: "multilingualSite",
    name: { en: "Arabic / French / English site", fr: "Site arabe / français / anglais", ar: "موقع بالعربية والفرنسية والإنجليزية" },
    desc: { en: "The showcase site in three languages, with a proper right-to-left Arabic layout.", fr: "Le site vitrine en trois langues, avec une vraie mise en page de droite à gauche pour l'arabe.", ar: "الموقع التعريفي بثلاث لغات، مع تخطيط صحيح من اليمين إلى اليسار للعربية." },
  },
  {
    id: "maintenance",
    name: { en: "Maintenance", fr: "Maintenance", ar: "الصيانة" },
    desc: { en: "Updates, content changes and monitoring after launch.", fr: "Mises à jour, modifications de contenu et suivi après la mise en ligne.", ar: "تحديثات وتعديلات على المحتوى ومتابعة بعد الإطلاق." },
  },
]

const HEADING: Record<Lang, { title: string; note: string }> = {
  en: { title: "Starting prices", note: "In dinars for Tunisia and in euros for clients abroad. You get a written quote after a free 30-minute call." },
  fr: { title: "Prix de départ", note: "En dinars pour la Tunisie, en euros pour l'étranger. Devis écrit après un appel gratuit de 30 minutes." },
  ar: { title: "الأسعار الابتدائية", note: "بالدينار لتونس وباليورو للعملاء في الخارج. تستلم عرض سعر مكتوباً بعد مكالمة مجانية مدتها 30 دقيقة." },
}

export default function DevPricing() {
  const { language } = useLanguage()
  const lang: Lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  return (
    <section id="pricing" aria-labelledby="dev-pricing-heading" className="wrap section">
      <div className="grid12 mb-10 items-end lg:mb-14">
        <h2 id="dev-pricing-heading" className="lg:col-span-7">{HEADING[lang].title}</h2>
        <p className="max-w-[46ch] text-muted-foreground lg:col-span-5">{HEADING[lang].note}</p>
      </div>
      <OfferRows offers={ITEMS.map((i) => ({ name: i.name[lang], text: i.desc[lang], priceId: i.id }))} />
    </section>
  )
}
