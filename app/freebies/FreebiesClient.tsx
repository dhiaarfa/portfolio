"use client"

import { useState, useSyncExternalStore } from "react"
import Image from "next/image"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { YouTubeFacade } from "@/components/youtube-facade"
import { useLanguage } from "@/components/language-provider"
import { publishedFreebies, type Freebie } from "@/lib/freebies"
import { learningResources, type LearningResource } from "@/lib/learning-resources"
import { freebieText } from "@/lib/freebie-i18n"
import { siteConfig } from "@/lib/site-config"

type Category = "all" | "design" | "training" | "development"
type ResourceFilter = "all" | LearningResource["category"]

const COPY = {
  en: {
    h1: "The templates I work with, free to download.",
    sub: "Briefs, checklists and session plans from my design and training work. You get the PDF on this page and a copy by email.",
    download: "Download", close: "Close", name: "Name (optional)", email: "Email",
    use: "Your email is used to send you this file. Nothing else, unless you tick the box.",
    news: "Also send me one email a month with a new template or session plan. I can stop it by replying to any email.",
    filter: "Filter", learnFilter: "Filter by subject",
    types: { youtube: "Video", article: "Article", course: "Course", tool: "Tool" },
    missingEmail: "Enter a valid email address so the file can reach you.",
  },
  fr: {
    h1: "Les modèles avec lesquels je travaille, à télécharger gratuitement.",
    sub: "Briefs, checklists et plans de session tirés de mon travail de design et de formation. Vous recevez le PDF sur cette page et une copie par email.",
    download: "Télécharger", close: "Fermer", name: "Nom (facultatif)", email: "Email",
    use: "Votre email sert à vous envoyer ce fichier. Rien d'autre, sauf si vous cochez la case.",
    news: "M'envoyer aussi un email par mois avec un nouveau modèle ou plan de session. Je peux arrêter en répondant à n'importe quel email.",
    filter: "Filtrer", learnFilter: "Filtrer par sujet",
    types: { youtube: "Vidéo", article: "Article", course: "Cours", tool: "Outil" },
    missingEmail: "Entrez une adresse email valide pour que le fichier vous parvienne.",
  },
  ar: {
    h1: "القوالب التي أعمل بها، مجانية للتحميل.",
    sub: "موجزات وقوائم تحقق وخطط جلسات من عملي في التصميم والتدريب. تحصل على ملف PDF في هذه الصفحة ونسخة بالبريد.",
    download: "تحميل", close: "إغلاق", name: "الاسم (اختياري)", email: "البريد الإلكتروني",
    use: "يُستخدم بريدك لإرسال هذا الملف إليك فقط، إلا إذا وضعت علامة في المربع.",
    news: "أرسل لي أيضاً رسالة واحدة في الشهر فيها قالب أو خطة جلسة جديدة. يمكنني إيقافها بالرد على أي رسالة.",
    filter: "تصفية", learnFilter: "تصفية حسب الموضوع",
    types: { youtube: "فيديو", article: "مقال", course: "دورة", tool: "أداة" },
    missingEmail: "أدخل بريداً إلكترونياً صحيحاً ليصلك الملف.",
  },
} as const

const parseCategory = (v: string | null): Category => (v === "design" || v === "training" || v === "development" ? v : "all")

/** First-page preview rendered from a freebie PDF path. */
const pdfPreview = (path: string) => `/images/freebies/previews/${path.split("/").pop()!.replace(/\.pdf$/, "")}.jpg`

/** ?category= from the address bar. useSyncExternalStore instead of
 *  useSearchParams(), which would make Next skip server rendering for the
 *  whole page. The server sees null ("all"). */
function subscribeToHistory(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  return () => window.removeEventListener("popstate", onChange)
}

function startDownload(url: string, kind: "pdf" | "canva") {
  if (kind === "canva") {
    window.open(url, "_blank", "noopener,noreferrer")
    return
  }
  const a = document.createElement("a")
  a.href = url
  a.setAttribute("download", "")
  a.rel = "noopener"
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function FreebiesClient() {
  const { t, language } = useLanguage()
  const c = COPY[language]
  const freebies = publishedFreebies()
  const [category, setCategory] = useState<Category>("all")
  const [resourceFilter, setResourceFilter] = useState<ResourceFilter>("all")
  const [selected, setSelected] = useState<Freebie | null>(null)

  // Follow ?category= when the URL changes; the tabs still set it freely.
  const param = useSyncExternalStore(subscribeToHistory, () => new URLSearchParams(window.location.search).get("category"), () => null)
  const [prevParam, setPrevParam] = useState<string | null>(null)
  if (param !== prevParam) {
    setPrevParam(param)
    setCategory(parseCategory(param))
  }

  const shown = freebies.filter((f) => category === "all" || f.category === category)
  const resources = learningResources.filter((r) => resourceFilter === "all" || r.category === resourceFilter)
  const label: Record<Category, string> = {
    all: t("freebiesCategoryAll"), design: t("freebiesCategoryDesign"), training: t("freebiesCategoryTraining"), development: t("freebiesCategoryDevelopment"),
  }

  return (
    <>
      <header className="wrap page-top">
        <div className="grid12 items-end">
          <h1 className="lg:col-span-7">{c.h1}</h1>
          <p className="max-w-[44ch] text-muted-foreground lg:col-span-4 lg:col-start-9">{c.sub}</p>
        </div>
      </header>

      <section id="freebies-grid" className="wrap pb-[clamp(72px,9.5vw,144px)] pt-12 lg:pt-16">
        <div role="group" aria-label={c.filter} className="mb-10 flex gap-x-7 overflow-x-auto border-b border-border scrollbar-hide">
          {(["all", "design", "training", "development"] as const).map((cat) => (
            <button key={cat} type="button" onClick={() => setCategory(cat)} aria-pressed={category === cat} className="tab -mb-px shrink-0">
              {label[cat]} <span className="tnum font-normal">{cat === "all" ? freebies.length : freebies.filter((f) => f.category === cat).length}</span>
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="py-12 text-muted-foreground">{t("freebies.empty")}</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((f, i) => (
              <li key={f.id} className="flex flex-col">
                {/* The real first page of the PDF, so people see what they get. */}
                <button type="button" onClick={() => setSelected(f)} className="group block text-start">
                  <span className="shot flex aspect-[5/4] items-end justify-center">
                    {f.delivery.kind === "pdf" && (
                      <Image src={pdfPreview(f.delivery.path)} alt="" width={360} height={509} priority={i < 3} sizes="(min-width: 1024px) 260px, 60vw" className="h-[90%] w-auto object-cover object-top" />
                    )}
                  </span>
                  <span className="mt-4 block font-display text-[1.25rem] font-semibold leading-snug decoration-1 underline-offset-[0.25em] group-hover:underline">{freebieText(f, "title", t)}</span>
                </button>
                <p className="mt-2 grow text-muted-foreground">{freebieText(f, "description", t)}</p>
                <p className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="meta">{freebieText(f, "format", t).replace(" · ", ", ")}</span>
                  <button type="button" onClick={() => setSelected(f)} className="link min-h-11 shrink-0">
                    {c.download}<span className="sr-only">: {freebieText(f, "title", t)}</span>
                  </button>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="learn-heading" className="rule section">
        <div className="wrap">
          <div className="grid12 mb-10 items-end">
            <h2 id="learn-heading" className="lg:col-span-7">{t("freebies.learnSectionTitle")}</h2>
            <p className="max-w-[46ch] text-muted-foreground lg:col-span-5">{t("freebies.learnSectionDesc")}</p>
          </div>
          <div role="group" aria-label={c.learnFilter} className="mb-10 flex gap-x-7 overflow-x-auto border-b border-border scrollbar-hide">
            {(["all", "design", "training", "development", "marketing"] as const).map((cat) => (
              <button key={cat} type="button" onClick={() => setResourceFilter(cat)} aria-pressed={resourceFilter === cat} className="tab -mb-px shrink-0">
                {t(`resourceFilter.${cat}`)}
              </button>
            ))}
          </div>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r) => (
              <li key={r.id}>
                {(r.youtubeId || r.image) && (
                  <div className="relative mb-4 aspect-video overflow-hidden bg-muted">
                    {r.youtubeId ? (
                      <YouTubeFacade id={r.youtubeId} title={t(r.titleKey)} />
                    ) : (
                      <Image src={r.image!} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                    )}
                  </div>
                )}
                <p className="meta">{c.types[r.type]}</p>
                <h3>{t(r.titleKey)}</h3>
                <p className="mt-2 text-muted-foreground">{t(r.descriptionKey)}</p>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center text-sm">
                  {r.type === "youtube" ? t("freebies.watchYoutube") : t("freebies.openResource")}<span className="sr-only">: {t(r.titleKey)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DownloadDialog freebie={selected} onClose={() => setSelected(null)} />
    </>
  )
}

function DownloadDialog({ freebie, onClose }: { freebie: Freebie | null; onClose: () => void }) {
  return (
    <DialogPrimitive.Root open={!!freebie} onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/55 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[61] max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-background p-6 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:p-9">
          {/* Keyed by file, so each opening starts from a clean form. */}
          {freebie && <DownloadForm key={freebie.id} freebie={freebie} />}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

function DownloadForm({ freebie }: { freebie: Freebie }) {
  const { t, language } = useLanguage()
  const c = COPY[language]
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [newsletter, setNewsletter] = useState(false)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "invalid">("idle")
  const [file, setFile] = useState<{ url: string; kind: "pdf" | "canva" } | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("invalid")
      document.getElementById("freebie-email")?.focus()
      return
    }
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "freebie", lang: language, name: name.trim(), email: email.trim(), freebieId: freebie.id, newsletter, website: "" }),
      })
      const data = await res.json()
      if (!res.ok || !data.downloadUrl) {
        setStatus("error")
        return
      }
      const url = freebie.delivery.kind === "pdf" ? `${window.location.origin}${freebie.delivery.path}` : data.downloadUrl
      setFile({ url, kind: data.kind })
      setStatus("success")
      startDownload(url, data.kind)
    } catch {
      setStatus("error")
    }
  }

  const title = freebieText(freebie, "title", t)
  return (
    <>
      <div className="flex items-start justify-between gap-6">
        <DialogPrimitive.Title className="!text-[1.5rem]">{status === "success" ? t("freebies.successTitle") : title}</DialogPrimitive.Title>
        <DialogPrimitive.Close className="link -mt-1.5 min-h-11 shrink-0 text-sm">{c.close}</DialogPrimitive.Close>
      </div>

      {status === "success" && file ? (
        <div role="status">
          <DialogPrimitive.Description className="mt-3 text-muted-foreground">{t("freebies.successMsg")}</DialogPrimitive.Description>
          <button type="button" onClick={() => startDownload(file.url, file.kind)} className="btn-green mt-6">
            {file.kind === "canva" ? t("freebies.openTemplate") : t("freebies.downloadNow")}
          </button>
          <p className="mt-5 text-sm text-muted-foreground">{t("freebies.emailCopy")} <span dir="ltr" className="text-foreground">{email}</span></p>
          <p className="mt-6 border-t border-border pt-5 text-sm">
            {t("freebies.conversionNudge")}{" "}
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="link">{t("bookFreeConsultation")}</a>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-3 space-y-5">
          <DialogPrimitive.Description className="text-muted-foreground">{freebieText(freebie, "description", t)}</DialogPrimitive.Description>
          <div className="space-y-1.5">
            <label htmlFor="freebie-email" className="block text-sm font-medium">{c.email}</label>
            <input id="freebie-email" type="email" required autoComplete="email" dir="ltr" value={email} onChange={(e) => { setEmail(e.target.value); if (status !== "loading") setStatus("idle") }} aria-invalid={status === "invalid"} aria-describedby={status === "invalid" ? "freebie-email-error" : undefined} className="field" />
            {status === "invalid" && <p id="freebie-email-error" className="text-sm text-destructive">{c.missingEmail}</p>}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="freebie-name" className="block text-sm font-medium">{c.name}</label>
            <input id="freebie-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field" />
          </div>
          <label className="flex cursor-pointer items-start gap-3 text-sm">
            <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent-fill)]" />
            <span>{c.news}</span>
          </label>
          <button type="submit" disabled={status === "loading"} aria-busy={status === "loading"} className="btn-green w-full">
            {status === "loading" ? t("contactFormSending") : c.download}
          </button>
          {status === "error" && <p role="alert" className="text-sm text-destructive">{t("freebies.errorMsg")}</p>}
          <p className="meta">{c.use}</p>
        </form>
      )}
    </>
  )
}
