import type { Project } from "@/components/sections/ProjectStack"

/**
 * Content for the two Home "Cards Almanac"-style project stacks. Facts
 * only -- nothing here is invented; every TODO marks something Dhia still
 * needs to supply (see the list at the bottom of the PR/commit message
 * that introduced this file).
 */

export const webProjects: Project[] = [
  {
    name: "DigiMyTech Talent Hub",
    meta: "2026 · Graduation project (PFE) · Solo build",
    description:
      "Built solo, end to end, across 5 Scrum sprints -- multi-LLM routing through OpenRouter, 109 automated tests spanning 24 files, deployed on Vercel. My graduation project, built the way I'd build for a real client.",
    metaFr: "2026 · Projet de fin d'études (PFE) · Réalisé seul",
    metaAr: "2026 · مشروع ختم الدروس (PFE) · إنجاز فردي",
    descriptionFr:
      "Réalisé seul, de bout en bout, en 5 sprints Scrum : routage multi-LLM via OpenRouter, 109 tests automatisés sur 24 fichiers, déployé sur Vercel. Mon projet de fin d'études, construit comme pour un vrai client.",
    descriptionAr:
      "أنجزته بمفردي من البداية إلى النهاية عبر 5 سباقات Scrum: توجيه بين عدة نماذج لغوية عبر OpenRouter، و109 اختبارات آلية في 24 ملفاً، ونشر على Vercel. مشروع تخرّجي، بنيته كما أبني لعميل حقيقي.",
    tags: ["Next.js 16", "Supabase", "AI SDK"],
    image: "/images/projects/digimytch/landing.png",
    // Internal case study (opens in the same tab -- see ProjectStack).
    href: "/work/digimytch",
  },
  {
    name: "dhia-portfolio.com",
    meta: "2026 · Personal site",
    description:
      "The site you're on right now -- Next.js 16, Tailwind v4, and Framer Motion, shipped on Vercel. Click through for a closer look at the code and the motion details.",
    tags: ["Next.js", "Tailwind v4", "Framer Motion"],
    // Dhia's ask: use his own hero photo for this card instead of a site
    // screenshot -- it's his personal site, so his face is the more
    // recognizable, personal thumbnail here.
    image: "/images/photos/dhia-main.png",
    href: "https://www.dhia-portfolio.com",
  },
  {
    name: "CRIT Tunisie",
    client: true,
    meta: "Web developer",
    description:
      "A production Next.js site I shipped as CRIT's developer (Sep-Dec 2025), built to make it simple for talents and companies to find the right service and reach out. Have a look.",
    metaFr: "Développeur web",
    metaAr: "مطوّر ويب",
    descriptionFr:
      "Un site Next.js en production que j'ai livré comme développeur chez CRIT (sept.-déc. 2025), pour aider talents et entreprises à trouver le bon service et à prendre contact. Allez voir.",
    descriptionAr:
      "موقع Next.js منشور طوّرته بصفتي مطوّر CRIT (سبتمبر-ديسمبر 2025)، ليسهّل على المواهب والشركات إيجاد الخدمة المناسبة والتواصل. ألقِ نظرة.",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/images/crit-screenshots/homepage.png",
    href: "https://crit-tunisie.net",
  },
  {
    name: "Best Dates & Fruits",
    client: true,
    meta: "Web",
    description:
      "A marketing site for a premium Tunisian dates brand -- product storytelling, seasonal sections, and a clean path from browsing to contact. See it live.",
    metaFr: "Web",
    metaAr: "ويب",
    descriptionFr:
      "Un site vitrine pour une marque tunisienne de dattes haut de gamme : récit produit, sections saisonnières et un parcours simple jusqu'au contact. À voir en ligne.",
    descriptionAr:
      "موقع تعريفي لعلامة تونسية فاخرة للتمور: سرد للمنتجات، أقسام موسمية، ومسار واضح من التصفح إلى التواصل. شاهده مباشرة.",
    tags: ["Next.js", "Tailwind"],
    image: "/images/bdaf-thumbnail.png",
    href: "https://bestdatesandfruits.com",
  },
]

export const designProjects: Project[] = [
  {
    name: "EL BACKSTORY",
    meta: "Motion & video",
    description:
      "Geopolitical explainer reels in Tunisian Darija for Instagram: research, script, voice, motion design and editing.",
    metaFr: "Motion & vidéo",
    metaAr: "موشن وفيديو",
    descriptionFr:
      "Des reels d'explication géopolitique en darija tunisienne pour Instagram : recherche, script, voix, motion design et montage.",
    descriptionAr:
      "ريلز تشرح الجغرافيا السياسية بالدارجة التونسية على إنستغرام: بحث، كتابة، تعليق صوتي، موشن ديزاين ومونتاج.",
    tags: ["After Effects", "Premiere Pro"],
    image: "/media/elbackstory/eb-1.jpg",
    href: "https://www.instagram.com/elbackstory/",
  },
  {
    name: "Youth Impact",
    client: true,
    meta: "Brand identity & campaign",
    description:
      "Visual identity and brand guide for Association YOUTH CLUBs. High-school clubs across Tunisia, 2025-2026.",
    metaFr: "Identité de marque & campagne",
    metaAr: "هوية بصرية وحملة",
    descriptionFr:
      "Identité visuelle et guide de marque pour l'Association YOUTH CLUBs. Des clubs de lycées partout en Tunisie, 2025-2026.",
    descriptionAr:
      "هوية بصرية ودليل علامة لجمعية YOUTH CLUBs. نوادٍ في المعاهد الثانوية في كامل تونس، 2025-2026.",
    tags: ["Illustrator", "Brand Identity"],
    image: "/images/projects/youth-impact-cover.jpg",
    href: "https://www.behance.net/gallery/257318465/Youth-Impact-Brand-Identity-Campaign-Guidelines",
  },
  {
    name: "MeetUp Pro",
    meta: "Event · Branding & campaign",
    description:
      "Owned the branding and campaign end to end for this event -- and it worked: 200+ people through the door and 800+ leads captured.",
    metaFr: "Événement · Branding et campagne",
    metaAr: "فعالية · هوية وحملة",
    descriptionFr:
      "J'ai porté le branding et la campagne de cet événement de bout en bout, avec un vrai résultat : plus de 200 participants et plus de 800 contacts récoltés.",
    descriptionAr:
      "تولّيت هوية هذه الفعالية وحملتها من البداية إلى النهاية، وكانت النتيجة واضحة: أكثر من 200 حاضر وأكثر من 800 جهة اتصال.",
    tags: ["Branding", "Campaign"],
    image: "/images/meetuppro-thumbnail.png",
    href: "/work/meetup-pro",
  },
  {
    name: "Tafani Travel",
    client: true,
    meta: "Branding",
    description:
      "A logo and full brand system for a travel agency, designed to stay sharp and consistent everywhere it shows up -- web, social, and printed travel collateral.",
    metaFr: "Branding",
    metaAr: "هوية بصرية",
    descriptionFr:
      "Un logo et un système de marque complet pour une agence de voyage, pensés pour rester nets et cohérents partout : web, réseaux sociaux et supports imprimés.",
    descriptionAr:
      "شعار ونظام هوية كامل لوكالة أسفار، مصمّم ليبقى واضحاً ومتناسقاً أينما ظهر: على الويب، في وسائل التواصل، وعلى المطبوعات.",
    tags: ["Illustrator", "Figma", "Photoshop"],
    image: "/images/tafani-white-png.png",
    href: "/work/tafani-travel",
  },
  {
    name: "Nakkla",
    client: true,
    meta: "Packaging",
    description:
      "Packaging design for Delice Nakkla, a Best Dates & Fruits product line -- box system and illustration work that makes dried-fruit treats feel like a gift, not just a snack.",
    metaFr: "Packaging",
    metaAr: "تغليف",
    descriptionFr:
      "Packaging pour Délice Nakkla, une gamme de Best Dates & Fruits : système de boîtes et illustrations qui font des fruits secs un cadeau, pas un simple en-cas.",
    descriptionAr:
      "تصميم تغليف لـ Délice Nakkla، إحدى منتجات Best Dates & Fruits: نظام علب ورسوم تجعل الفواكه الجافة هدية لا مجرد وجبة خفيفة.",
    tags: ["Packaging", "Illustrator"],
    image: "/projects/nakkla.jpg",
  },
  {
    name: "ONE SPACE",
    client: true,
    meta: "Branding",
    description:
      "A full visual identity for this creative studio -- logotype, gold-foil system, business cards, and brand collateral, built to feel as premium as the work it represents.",
    tags: ["Illustrator", "Photoshop", "InDesign"],
    image: "/images/one-space-gold.png",
  },
  {
    name: "CRIT Tunisie",
    client: true,
    meta: "Brand identity",
    description:
      "Designed the logo mark and brand identity for CRIT Tunisie, a corporate recruitment firm -- now the face of their site, stand designs, and everything client-facing.",
    tags: ["Illustrator", "Brand Identity"],
    image: "/projects/crit-tunisie-brand.png",
  },
]

const pick = (list: Project[], name: string) => list.find((p) => p.name === name)!

/**
 * Master roadmap 2.1 (Oct 2026): Home used to run both stacks back to back
 * (9 cards, ~8.3k px of scroll). Now one mixed stack, alternating web and
 * design so neither track dominates. webProjects/designProjects above stay
 * intact -- restoring the two-stack layout is a HomePageClient-only change.
 */
export const selectedWork: Project[] = [
  pick(webProjects, "CRIT Tunisie"),
  pick(designProjects, "MeetUp Pro"),
  pick(designProjects, "Youth Impact"),
  pick(designProjects, "Tafani Travel"),
  pick(webProjects, "DigiMyTech Talent Hub"),
  pick(designProjects, "EL BACKSTORY"),
]

/** Picks the French/Arabic copy for a project card, English when missing. */
export function localizeProject(p: Project, language: string): Project {
  if (language === "fr") return { ...p, meta: p.metaFr ?? p.meta, description: p.descriptionFr ?? p.description }
  if (language === "ar") return { ...p, meta: p.metaAr ?? p.meta, description: p.descriptionAr ?? p.description }
  return p
}
