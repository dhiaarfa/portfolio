"use client"

import Image from "next/image"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import { ContactSection } from "@/components/contact-form"
import ClientLogosStrip from "@/components/client-logos-strip"
import OfferRows from "@/components/offer-rows"
import ProcessLines from "@/components/how-we-work-section"
import ResourcesInsightsStrip from "@/components/resources-insights-strip"
import TrackFaq, { FaqRows } from "@/components/track-faq"
import TrainerImpactMap from "@/components/trainer-impact-map"
import { useLanguage } from "@/components/language-provider"
import { formatStat, trainerCredentials, trainingMilestones } from "@/lib/profile"
import { publishedTrainingCaseStudies, publishedTrainingOffers, trainingHowWeWork } from "@/lib/trainer"

const n = formatStat

const COPY = {
  en: {
    h1: "Training for NGOs, schools and youth programmes.",
    sub: "Workshops, multi-session programmes and training of trainers, in Arabic, French and English. Each starts with a needs analysis and ends with a report you can show your funders.",
    book: "Request a training", sheet: "One-page profile (PDF)",
    figures: `So far: ${n("participantsTrained")} participants in ${n("trainingCycles")} training sessions. That is ${n("trainingHours")} hours as a trainer and ${n("facilitationHours")} hours as a facilitator, in Tunisia, in Morocco and online.`,
    heroAlt: "Dhia raising his arm in front of a wall covered with flip-chart sheets and sticky notes",
    groupAlt: "Around thirty young participants and trainers posing together in a bright training room",
    offers: "What you can book", offersText: "A needs analysis is part of every offer. Travel and accommodation are added when a session needs them.", for: "For",
    cases: "Two programmes in detail", brief: "Brief", delivered: "What I did", outcome: "Result",
    participant: "As a participant", participantText: "IOM Youth and Innovation Hackathon, Doha, December 2024. Selected among 11 from more than 200 applications; our team finished second with a new version of MigApp, the migrant information app.",
    participantAlt: "Dhia and two teammates holding the Tunisian flag on stage at the IOM hackathon in Doha",
    process: "How we work together",
    method: "How I train", methodText: "The sessions rest on four published models: Kolb's learning cycle (1984), McCarthy's 4MAT (1980), Dewey on reflection (1933) and the Council of Europe's work on non-formal education.",
    journey: "Since 2019", creds: "Certifications",
  },
  fr: {
    h1: "Des formations pour les ONG, les écoles et les programmes jeunesse.",
    sub: "Ateliers, programmes en plusieurs sessions et formations de formateurs, en arabe, français et anglais. Chaque mission part d'une analyse des besoins et se termine par un rapport à montrer à vos bailleurs.",
    book: "Demander une formation", sheet: "Profil d'une page (PDF)",
    figures: `À ce jour : ${n("participantsTrained").replace(",", " ")} participants en ${n("trainingCycles")} sessions de formation. Soit ${n("trainingHours")} heures comme formateur et ${n("facilitationHours")} heures comme facilitateur, en Tunisie, au Maroc et en ligne.`,
    heroAlt: "Dhia lève le bras devant un mur couvert de feuilles de paperboard et de post-it",
    groupAlt: "Une trentaine de jeunes participants et formateurs posent ensemble dans une salle de formation lumineuse",
    offers: "Ce que vous pouvez réserver", offersText: "L'analyse des besoins fait partie de chaque offre. Le déplacement et l'hébergement s'ajoutent quand la session le nécessite.", for: "Pour",
    cases: "Deux programmes en détail", brief: "Brief", delivered: "Ce que j'ai fait", outcome: "Résultat",
    participant: "Comme participant", participantText: "Hackathon Jeunesse et Innovation de l'OIM, Doha, décembre 2024. Sélectionné parmi 11 personnes sur plus de 200 candidatures ; notre équipe a fini deuxième avec une nouvelle version de MigApp, l'application d'information pour les migrants.",
    participantAlt: "Dhia et deux coéquipières tiennent le drapeau tunisien sur scène au hackathon de l'OIM à Doha",
    process: "Comment on travaille ensemble",
    method: "Ma façon de former", methodText: "Les sessions s'appuient sur quatre modèles publiés : le cycle d'apprentissage de Kolb (1984), le 4MAT de McCarthy (1980), Dewey sur la réflexion (1933) et les travaux du Conseil de l'Europe sur l'éducation non formelle.",
    journey: "Depuis 2019", creds: "Certifications",
  },
  ar: {
    h1: "تدريبات للجمعيات والمدارس وبرامج الشباب.",
    sub: "ورشات وبرامج متعددة الجلسات وتدريب مدرّبين، بالعربية والفرنسية والإنجليزية. تبدأ كل مهمة بتحليل للاحتياجات وتنتهي بتقرير يمكنك عرضه على المموّلين.",
    book: "اطلب تدريباً", sheet: "ملف تعريفي في صفحة (PDF)",
    figures: `حتى الآن: أكثر من ${n("participantsTrained").replace("+", "")} مشارك في ${n("trainingCycles")} جلسة تدريب، أي أكثر من ${n("trainingHours").replace("+", "")} ساعة كمدرّب و${n("facilitationHours").replace("+", "")} ساعة كميسّر، في تونس والمغرب وعن بعد.`,
    heroAlt: "ضياء يرفع ذراعه أمام جدار مغطى بأوراق كبيرة وملصقات ملاحظات",
    groupAlt: "نحو ثلاثين مشاركاً شاباً ومدرّبين في صورة جماعية داخل قاعة تدريب مضيئة",
    offers: "ما يمكنك حجزه", offersText: "تحليل الاحتياجات جزء من كل عرض. تُضاف تكاليف التنقل والإقامة عندما تتطلبها الجلسة.", for: "لـ",
    cases: "برنامجان بالتفصيل", brief: "الموجز", delivered: "ما قمت به", outcome: "النتيجة",
    participant: "كمشارك", participantText: "هاكاثون الشباب والابتكار للمنظمة الدولية للهجرة، الدوحة، ديسمبر 2024. اختِرت ضمن 11 شخصاً من أكثر من 200 طلب، وحلّ فريقنا ثانياً بنسخة جديدة من MigApp، تطبيق معلومات المهاجرين.",
    participantAlt: "ضياء وزميلتان يحملون العلم التونسي على المنصة في هاكاثون المنظمة الدولية للهجرة بالدوحة",
    process: "كيف نعمل معاً",
    method: "طريقتي في التدريب", methodText: "تستند الجلسات إلى أربعة نماذج منشورة: دورة التعلّم لكولب (1984)، و4MAT لماكارثي (1980)، وديوي حول التأمل (1933)، وأعمال مجلس أوروبا حول التعليم غير النظامي.",
    journey: "منذ 2019", creds: "الشهادات",
  },
} as const

const SHEET = { en: "/freebies/trainer-one-sheet.pdf", fr: "/freebies/trainer-one-sheet-fr.pdf", ar: "/freebies/trainer-one-sheet-ar.pdf" } as const
const SUFFIX = { en: "En", fr: "Fr", ar: "Ar" } as const
const PILLARS = ["pillarTna", "pillarKolb", "pillar4mat", "pillarGroup", "pillarTot", "pillarNfe"] as const

export default function TrainerClientPage() {
  const { t, language } = useLanguage()
  const c = COPY[language]
  const L = SUFFIX[language]
  // The Doha hackathon was attended as a participant, so it is not shown among
  // the programmes he ran.
  const studies = publishedTrainingCaseStudies().filter((s) => s.id !== "iom-doha")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <header className="wrap page-top">
          <div className="grid12 items-end">
            <div className="lg:col-span-6 lg:pb-4">
              <h1>{c.h1}</h1>
              <p className="lead mt-6 max-w-[32em] text-muted-foreground">{c.sub}</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
                <a href="#contact-form" className="btn-green">{c.book}</a>
                <a href={SHEET[language]} download className="btn-outline">{c.sheet}</a>
              </p>
            </div>
            <div className="shot aspect-[4/3] lg:col-span-6 lg:aspect-[6/5]">
              <Image src="/images/photos/dhia-facilitating-board.jpg" alt={c.heroAlt} fill priority quality={85} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[42%_30%]" />
            </div>
          </div>
        </header>

        <section id="trainer-impact" className="wrap section">
          <p className="max-w-[30em] text-[clamp(1.375rem,2.6vw,2.25rem)] leading-[1.4] [text-wrap:pretty]">{c.figures}</p>
        </section>

        <div className="wrap">
          <div className="shot aspect-[3/2] lg:aspect-[21/9]">
            <Image src="/images/trainer/moment-group.jpg" alt={c.groupAlt} fill quality={85} sizes="(min-width: 1440px) 1320px, 100vw" className="object-cover object-[50%_62%]" />
          </div>
        </div>

        <section id="training-offers" aria-labelledby="offers-heading" className="wrap section">
          <div className="grid12 mb-10 items-end lg:mb-14">
            <h2 id="offers-heading" className="lg:col-span-7">{c.offers}</h2>
            <p className="max-w-[46ch] text-muted-foreground lg:col-span-5">{c.offersText}</p>
          </div>
          <OfferRows
            offers={publishedTrainingOffers().map((o) => ({
              name: o[`name${L}`],
              text: `${o[`outcome${L}`]}.`,
              note: o[`format${L}`].replaceAll(" · ", ", "),
              includes: o[`includes${L}`],
              priceId: o.priceId,
            }))}
          />
        </section>

        <section id="training-portfolio" aria-labelledby="cases-heading" className="bg-muted section">
          <div className="wrap">
            <h2 id="cases-heading" className="mb-12">{c.cases}</h2>
            <div className="space-y-16 lg:space-y-24">
              {studies.map((s, i) => (
                <article key={s.id} className="grid12 items-center">
                  <div className={`shot aspect-[4/3] lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={s.image} alt={`${t(s.titleKey)}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className={`lg:col-span-5 ${i % 2 ? "" : "lg:col-start-8"}`}>
                    <h3 className="!text-[clamp(1.25rem,1.9vw,1.625rem)]">{t(s.titleKey)}</h3>
                    <p className="meta mt-1">{s[`client${L}`].replaceAll(" · ", ", ")}</p>
                    <dl className="mt-6 space-y-4">
                      {([[c.brief, s[`brief${L}`]], [c.delivered, s[`delivered${L}`]], [c.outcome, s[`outcome${L}`]]] as const).map(([k, v]) => (
                        <div key={k}><dt className="font-semibold">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>
                      ))}
                    </dl>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-20 grid12 items-center border-t border-foreground/20 pt-10">
              <div className="shot aspect-[3/2] lg:col-span-3">
                <Image src="/images/trainer/iom-hackathon-doha-2024.png" alt={c.participantAlt} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover object-[50%_40%]" />
              </div>
              <div className="lg:col-span-8">
                <h3>{c.participant}</h3>
                <p className="mt-2 max-w-[64ch] text-muted-foreground">{c.participantText}</p>
              </div>
            </div>
          </div>
        </section>

        <TrainerImpactMap />
        <ClientLogosStrip />

        <div className="rule" />
        <ProcessLines
          id="trainer-process"
          heading={c.process}
          steps={trainingHowWeWork.map((s) => ({ title: s[`title${L}`], text: s[`desc${L}`] }))}
        />

        <section aria-labelledby="method-heading" className="pb-[clamp(72px,9.5vw,144px)]">
          <div className="wrap grid12">
            <div className="lg:col-span-4">
              <h2 id="method-heading">{c.method}</h2>
              <p className="mt-4 max-w-[40ch] text-muted-foreground">{c.methodText}</p>
            </div>
            <FaqRows className="lg:col-span-8" items={PILLARS.map((p) => ({ q: t(`${p}Title`), a: t(`${p}Desc`) }))} />
          </div>
        </section>

        <section id="journey" className="pb-[clamp(72px,9.5vw,144px)]">
          <div className="wrap grid12 !gap-y-16">
            <div className="lg:col-span-7">
              <h2 className="mb-8">{c.journey}</h2>
              <ol className="rows">
                {trainingMilestones.map((m) => (
                  <li key={m.year} className="grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[5rem_minmax(0,1fr)]">
                    <span className="tnum text-muted-foreground">{m.year}</span>
                    <span>
                      <span className="block font-semibold">{t(m.titleKey)}</span>
                      <span className="block text-muted-foreground">{t(m.descKey, m.params)}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="mb-8">{c.creds}</h2>
              <ul className="rows">
                {trainerCredentials.map((cert) => (
                  <li key={cert.id} className="py-5">
                    <span className="block font-semibold">{t(cert.titleKey)}</span>
                    <span className="meta block">{t(cert.orgKey)}, <span className="tnum">{cert.year}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <ResourcesInsightsStrip focus="training" />
        <div className="rule" />
        <TrackFaq track="training" />
        <ContactSection heading={t("footerReadyProjectTraining")} text={t("requestTrainingDesc")} service="training" />
      </main>
      <Footer cta={false} />
    </div>
  )
}
