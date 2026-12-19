"use client"

import { useLanguage } from "@/components/language-provider"
import { formatStat } from "@/lib/profile"

/**
 * Trainer profile at a glance (inspiration brief, optional addition): the
 * facts an organiser checks before booking, in one box. Every line comes
 * from data already on this site: languages and countries from the hero
 * copy, formats from lib/trainer.ts offers, topics and references from the
 * case studies (IFMSA, IOM) and the CNFCPP certification in lib/profile.ts.
 */
const ROWS = [
  {
    label: { en: "Languages", fr: "Langues", ar: "اللغات" },
    value: {
      en: "Arabic, French, English",
      fr: "Arabe, français, anglais",
      ar: "العربية، الفرنسية، الإنجليزية",
    },
  },
  {
    label: { en: "Topics", fr: "Thèmes", ar: "المواضيع" },
    value: {
      en: "Non-formal education, human rights, leadership, youth development, train-the-trainer",
      fr: "Éducation non formelle, droits humains, leadership, développement des jeunes, formation de formateurs",
      ar: "التعليم غير النظامي، حقوق الإنسان، القيادة، تنمية الشباب، تدريب المدربين",
    },
  },
  {
    label: { en: "Formats", fr: "Formats", ar: "الصيغ" },
    value: {
      en: "Half-day workshops, multi-session programmes, TOT (2–5 days), keynotes and facilitation, in person or online",
      fr: "Ateliers d'une demi-journée, programmes multi-sessions, TOT (2 à 5 jours), conférences et facilitation, en présentiel ou en ligne",
      ar: "ورشات نصف يوم، برامج متعددة الجلسات، تدريب المدربين (2 إلى 5 أيام)، كلمات رئيسية وتيسير، حضورياً أو عن بعد",
    },
  },
  {
    label: { en: "Delivered in", fr: "Interventions", ar: "أماكن التنفيذ" },
    value: {
      en: "Tunisia, Morocco, online",
      fr: "Tunisie, Maroc, en ligne",
      ar: "تونس، المغرب، عن بعد",
    },
  },
  {
    label: { en: "References", fr: "Références", ar: "المرجعيات" },
    value: {
      en: `CNFCPP-certified trainer · IFMSA, IOM and ${formatStat("trainingPartners")} partner organisations`,
      fr: `Formateur certifié CNFCPP · IFMSA, OIM et ${formatStat("trainingPartners")} organisations partenaires`,
      ar: `مدرب معتمد من CNFCPP · IFMSA، المنظمة الدولية للهجرة و${formatStat("trainingPartners")} منظمة شريكة`,
    },
  },
] as const

export default function TrainerProfileCard() {
  const { language } = useLanguage()
  const lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const heading = { en: "Trainer profile", fr: "Profil du formateur", ar: "ملف المدرب" }[lang]
  // One-page PDF for organisers to forward internally (built from
  // scripts/freebies/trainer-one-sheet*.html).
  const download = { en: "Download the one-page profile (PDF)", fr: "Télécharger la fiche d'une page (PDF)", ar: "تحميل الملف التعريفي في صفحة واحدة (PDF)" }[lang]

  return (
    <section aria-labelledby="trainer-profile-heading" className="et-wrap">
      <div className="et-card et-profile">
        <h2 id="trainer-profile-heading" className="et-mono">
          {heading}
        </h2>
        <dl className="et-dl">
          {ROWS.map(({ label, value }) => (
            <div key={label.en}>
              <dt>{label[lang]}</dt>
              <dd>{value[lang]}</dd>
            </div>
          ))}
        </dl>
        <p className="et-dl-foot">
          <span>{download}</span>
          <a href="/freebies/trainer-one-sheet.pdf" download className="et-pill et-ghost" hrefLang="en">
            English
          </a>
          <a href="/freebies/trainer-one-sheet-fr.pdf" download className="et-pill et-ghost" hrefLang="fr">
            Français
          </a>
          <a href="/freebies/trainer-one-sheet-ar.pdf" download className="et-pill et-ghost" hrefLang="ar" lang="ar">
            العربية
          </a>
        </p>
      </div>
    </section>
  )
}
