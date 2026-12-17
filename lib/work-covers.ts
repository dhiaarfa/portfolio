import type { WorkProject } from "@/lib/work"

/**
 * One cover per project, the identity or product in use rather than a bare
 * logo, with alt text that says what the picture shows. `nature` is what kind
 * of work it was, shown next to the title so nobody has to guess.
 *
 * Years are only filled in where a date is on record (lib/profile.ts). Open
 * questions for Dhia: the year of the other projects, and whether TravelTodo
 * was commissioned or a pitch.
 */
type L = "en" | "fr" | "ar"
export type Nature = "client" | "inhouse" | "event" | "mockup" | "graduation" | "concept"

type Cover = {
  src: string
  width: number
  height: number
  /** CSS object-position for crops. */
  focus?: string
  /** Contain instead of cropping (logo plates, screenshots). */
  contain?: boolean
  alt: Record<L, string>
  nature: Nature
  year?: string
  /** A second picture shown beside the cover on the case study. */
  pair?: { src: string; alt: Record<L, string> }
}

export const NATURE_LABEL: Record<Nature, Record<L, string>> = {
  client: { en: "Client project", fr: "Projet client", ar: "مشروع لعميل" },
  inhouse: { en: "In-house role", fr: "Poste en interne", ar: "عمل داخل الشركة" },
  event: { en: "Event", fr: "Événement", ar: "فعالية" },
  mockup: { en: "Campaign mockups", fr: "Maquettes de campagne", ar: "نماذج حملة" },
  graduation: { en: "Graduation project", fr: "Projet de fin d'études", ar: "مشروع تخرّج" },
  concept: { en: "Concept", fr: "Concept", ar: "تصوّر" },
}

export const workCovers: Record<string, Cover> = {
  "best-dates-fruits": {
    src: "/projects/nakkla.jpg", width: 2600, height: 1857, focus: "50% 55%", nature: "client",
    alt: {
      en: "Two Délice Nakkla boxes on a dark stone surface, one open and full of dates, with a patterned sleeve and kraft interior",
      fr: "Deux boîtes Délice Nakkla sur une surface en pierre sombre, l'une ouverte et remplie de dattes, avec un étui à motifs et un intérieur kraft",
      ar: "علبتان من Délice Nakkla على سطح حجري داكن، إحداهما مفتوحة ومليئة بالتمر، بغلاف مزخرف وداخل من الكرافت",
    },
  },
  "speranza-cafe": {
    src: "/images/speranza-benna.jpg", width: 1080, height: 1350, focus: "50% 30%", nature: "client",
    alt: {
      en: "Speranza poster with a large white Arabic headline above a cast-iron dish of vegetables on a wooden board",
      fr: "Affiche Speranza avec un grand titre arabe blanc au-dessus d'un plat en fonte de légumes posé sur une planche en bois",
      ar: "ملصق Speranza بعنوان عربي أبيض كبير فوق طبق خضار في وعاء من الحديد على لوح خشبي",
    },
    pair: {
      src: "/images/speranza-pasta.jpg",
      alt: {
        en: "Speranza Ramadan poster: a white Arabic headline on royal blue above a patterned bowl of pasta",
        fr: "Affiche Ramadan de Speranza : titre arabe blanc sur fond bleu roi au-dessus d'un bol de pâtes à motifs",
        ar: "ملصق رمضان لـ Speranza: عنوان عربي أبيض على خلفية زرقاء ملكية فوق طبق معكرونة مزخرف",
      },
    },
  },
  "one-space": {
    src: "/images/one-space-mockup.jpg", width: 2300, height: 1534, focus: "50% 45%", nature: "client",
    alt: {
      en: "Two ONE SPACE cards, one black and one light grey, standing beside a small potted plant in soft shadow",
      fr: "Deux cartes ONE SPACE, l'une noire et l'autre gris clair, debout à côté d'une petite plante en pot dans une ombre douce",
      ar: "بطاقتان لـ ONE SPACE، سوداء ورمادية فاتحة، واقفتان بجانب نبتة صغيرة في ظل ناعم",
    },
  },
  "tafani-travel": {
    src: "/images/tafani-white-png.png", width: 2600, height: 2600, contain: true, nature: "client",
    alt: {
      en: "Tafani logo: dark blue lettering with an orange plane rising from the letter f",
      fr: "Logo Tafani : lettres bleu foncé et un avion orange qui s'élève depuis la lettre f",
      ar: "شعار Tafani: حروف زرقاء داكنة وطائرة برتقالية ترتفع من حرف f",
    },
  },
  "meetup-pro": {
    src: "/images/meetuppro-thumbnail.png", width: 808, height: 632, nature: "event",
    alt: {
      en: "MeetUp Pro key visual: a green glass-like M on black, with small photos, phones and the date 7 June around it",
      fr: "Visuel principal de MeetUp Pro : un M vert effet verre sur fond noir, entouré de petites photos, de téléphones et de la date du 7 juin",
      ar: "التصميم الرئيسي لـ MeetUp Pro: حرف M أخضر زجاجي على خلفية سوداء تحيط به صور صغيرة وهواتف وتاريخ 7 جوان",
    },
  },
  "traveltodo-campaign": {
    src: "/images/billboard-48x14-ft-mockup-3.jpeg", width: 2600, height: 1950, focus: "50% 45%", nature: "mockup",
    alt: {
      en: "Mockup of a TravelTodo billboard against a blue sky, with an Arabic slogan and the 2025 customer service award badge",
      fr: "Maquette d'un panneau TravelTodo sur fond de ciel bleu, avec un slogan en arabe et le badge Élu service client 2025",
      ar: "نموذج للوحة إعلانية لـ TravelTodo أمام سماء زرقاء، بشعار عربي وشارة خدمة العملاء لسنة 2025",
    },
  },
  digimytch: {
    src: "/images/projects/digimytch/kanban.png", width: 1024, height: 517, focus: "0% 0%", nature: "graduation", year: "2026",
    alt: {
      en: "DigiMyTech application tracker: four columns for to do, sent, interview and offer, with two candidate cards",
      fr: "Suivi des candidatures DigiMyTech : quatre colonnes, à traiter, envoyée, entretien et offre reçue, avec deux cartes",
      ar: "متابعة الطلبات في DigiMyTech: أربعة أعمدة للمعالجة والإرسال والمقابلة والعرض، مع بطاقتين",
    },
  },
  "crit-tunisie": {
    src: "/images/crit-screenshots/homepage.png", width: 1600, height: 1000, focus: "50% 0%", nature: "inhouse", year: "2025",
    alt: {
      en: "CRIT Tunisie homepage: job search form, red notice bar and a photo of two people working at a laptop",
      fr: "Page d'accueil de CRIT Tunisie : recherche d'emploi, bandeau rouge et photo de deux personnes devant un ordinateur",
      ar: "الصفحة الرئيسية لـ CRIT Tunisie: نموذج بحث عن عمل وشريط أحمر وصورة لشخصين أمام حاسوب",
    },
  },
}

export function natureOf(project: WorkProject): Nature {
  return workCovers[project.slug]?.nature ?? (project.concept ? "concept" : "client")
}
