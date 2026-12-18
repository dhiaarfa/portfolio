/**
 * Copy for the Dec 2026 home ("two scripts, one person"). Only facts that
 * are already on the site: the three disciplines, the 1,120+ trained figure
 * from siteConfig, the organisations and the MeetUp Pro quote. Kept in one
 * small file so the three languages can be checked side by side.
 */
export type HomeCopy = {
  open: string
  city: string
  langs: string
  statement: { pre: string; design: string; ids: string; train: string; people: string; build: string; sites: string; post: string }
  sub: [string, string]
  workTitle: string
  roomsTitle: string
  rooms: { title: string; other: string; line: string; href: string }[]
  trainLine: string
  orgsLead: string
  talk: string
  talkOther: string
  callNote: string
  see: string
}

const en: HomeCopy = {
  open: "Open for new projects",
  city: "Tunis",
  langs: "Arabic, French, English",
  statement: { pre: "I", design: "design", ids: "identities,", train: "train", people: "people and", build: "build", sites: "websites,", post: "in three languages." },
  sub: ["Tunisia", "Identity, training, web"],
  workTitle: "Selected work",
  roomsTitle: "Three things I do, and they talk to each other",
  rooms: [
    { title: "Design", other: "تصميم", line: "Brand identities that look the same on a cup, a billboard and a phone.", href: "/designer" },
    { title: "Training", other: "تدريب", line: "Workshops that change what people do on Monday.", href: "/trainer" },
    { title: "Web", other: "ويب", line: "Fast sites in three languages, right to left included.", href: "/developer" },
  ],
  trainLine: "people trained. Workshops that change what people do on Monday.",
  orgsLead: "Trained, facilitated or designed with",
  talk: "Let’s talk",
  talkOther: "لنتحدث",
  callNote: "A free 30-minute call, in Arabic, French or English.",
  see: "See the case",
}

const fr: HomeCopy = {
  open: "Disponible pour de nouveaux projets",
  city: "Tunis",
  langs: "Arabe, français, anglais",
  statement: { pre: "Je", design: "conçois", ids: "des identités,", train: "forme", people: "des gens et", build: "construis", sites: "des sites,", post: "en trois langues." },
  sub: ["Tunisie", "Identité, formation, web"],
  workTitle: "Projets choisis",
  roomsTitle: "Trois métiers qui se parlent",
  rooms: [
    { title: "Design", other: "تصميم", line: "Des identités qui restent les mêmes sur une tasse, un panneau et un téléphone.", href: "/designer" },
    { title: "Formation", other: "تدريب", line: "Des ateliers qui changent ce que les gens font le lundi.", href: "/trainer" },
    { title: "Web", other: "ويب", line: "Des sites rapides en trois langues, de droite à gauche compris.", href: "/developer" },
  ],
  trainLine: "personnes formées. Des ateliers qui changent ce que les gens font le lundi.",
  orgsLead: "Formations, animations ou design avec",
  talk: "Parlons-en",
  talkOther: "لنتحدث",
  callNote: "Un appel gratuit de 30 minutes, en arabe, en français ou en anglais.",
  see: "Voir le projet",
}

const ar: HomeCopy = {
  open: "متاح لمشاريع جديدة",
  city: "تونس",
  langs: "العربية، الفرنسية، الإنجليزية",
  statement: { pre: "", design: "أصمّم", ids: "هويات،", train: "أدرّب", people: "الناس", build: "وأبني", sites: "مواقع،", post: "بثلاث لغات." },
  sub: ["تونس", "هوية، تدريب، ويب"],
  workTitle: "أعمال مختارة",
  roomsTitle: "ثلاثة أشياء أتقنها، وكلها تتحدث مع بعضها",
  rooms: [
    { title: "تصميم", other: "Design", line: "هوية تبدو نفسها على الكوب واللوحة والهاتف.", href: "/designer" },
    { title: "تدريب", other: "Training", line: "ورشات تغيّر ما يفعله الناس يوم الإثنين.", href: "/trainer" },
    { title: "ويب", other: "Web", line: "مواقع سريعة بثلاث لغات، من اليمين إلى اليسار أيضاً.", href: "/developer" },
  ],
  trainLine: "متدرّباً. ورشات تغيّر ما يفعله الناس يوم الإثنين.",
  orgsLead: "تدريب أو تيسير أو تصميم مع",
  talk: "لنتحدث",
  talkOther: "Let’s talk",
  callNote: "مكالمة مجانية لمدة 30 دقيقة، بالعربية أو الفرنسية أو الإنجليزية.",
  see: "شاهد المشروع",
}

export const homeCopy = (language: string): HomeCopy => (language === "fr" ? fr : language === "ar" ? ar : en)
