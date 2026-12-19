"use client"

import type React from "react"
import { useState, useSyncExternalStore } from "react"
import { YouTubeFacade } from "@/components/youtube-facade"
import { useAutoAnimate } from "@formkit/auto-animate/react"
import Image from "next/image"
import { Download, Lock, CheckCircle, X, Mail, ExternalLink } from "lucide-react"
import { publishedFreebies, type Freebie } from "@/lib/freebies"
import { learningResources, type LearningResource } from "@/lib/learning-resources"
import { useLanguage } from "@/components/language-provider"
import { freebieText } from "@/lib/freebie-i18n"
import { siteConfig } from "@/lib/site-config"

type Category = "all" | "design" | "training" | "development"
type ResourceFilter = "all" | LearningResource["category"]

function resourceCategoryLabel(cat: LearningResource["category"], t: (k: string) => string) {
  const map: Record<LearningResource["category"], string> = {
    design: t("resourceFilter.design"),
    training: t("resourceFilter.training"),
    development: t("resourceFilter.development"),
    marketing: t("resourceFilter.marketing"),
  }
  return map[cat]
}

interface FormData {
  name: string
  email: string
  website: string
}

function parseCategory(value: string | null): Category {
  if (value === "design" || value === "training" || value === "development") return value
  return "all"
}

/** First-page preview rendered from a freebie PDF path. */
const pdfPreview = (path: string) =>
  `/images/freebies/previews/${path.split("/").pop()!.replace(/\.pdf$/, "")}.jpg`

/** ?category= from the address bar. Read with useSyncExternalStore instead of
 *  useSearchParams(): that hook made Next skip server rendering for this whole
 *  page (the HTML held only "Loading…"), so crawlers and slow phones got an
 *  empty page. The server snapshot is null ("all"); the real value applies
 *  right after hydration. */
function subscribeToHistory(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  return () => window.removeEventListener("popstate", onChange)
}
function useCategoryParam(): string | null {
  return useSyncExternalStore(
    subscribeToHistory,
    () => new URLSearchParams(window.location.search).get("category"),
    () => null,
  )
}

export default function FreebiesClient() {
  const { t, language } = useLanguage()
  const freebies = publishedFreebies()
  const [activeCategory, setActiveCategory] = useState<Category>("all")
  const [resourceFilter, setResourceFilter] = useState<ResourceFilter>("all")
  const [selectedFreebie, setSelectedFreebie] = useState<Freebie | null>(null)
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", website: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [downloadKind, setDownloadKind] = useState<"pdf" | "canva" | null>(null)
  const [unlockedIds, setUnlockedIds] = useState<string[]>([])
  // Smooths the grid reflow when a category filter narrows/widens the
  // result set, items already in view slide to their new slot instead of
  // the whole grid silently jumping (Master to-do list, Tier 6).
  const [freebiesGridRef] = useAutoAnimate<HTMLDivElement>()
  const [resourcesGridRef] = useAutoAnimate<HTMLDivElement>()

  // Follow ?category= when the URL changes (e.g. the /trainer "free
  // resources" link). Adjusted during render rather than in a useEffect,
  // React's recommended pattern for resetting state when an input changes;
  // the filter buttons still set activeCategory freely in between.
  const categoryParam = useCategoryParam()
  const [prevCategoryParam, setPrevCategoryParam] = useState<string | null>(null)
  if (categoryParam !== prevCategoryParam) {
    setPrevCategoryParam(categoryParam)
    setActiveCategory(parseCategory(categoryParam))
  }

  const filtered = freebies.filter((f) => (activeCategory === "all" ? true : f.category === activeCategory))
  const filteredResources = learningResources.filter((r) =>
    resourceFilter === "all" ? true : r.category === resourceFilter
  )

  const triggerDownload = (url: string, kind: "pdf" | "canva") => {
    if (kind === "canva") {
      window.open(url, "_blank", "noopener,noreferrer")
      return
    }
    const a = document.createElement("a")
    a.href = url
    a.setAttribute("download", "")
    a.rel = "noopener"
    a.target = "_blank"
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedFreebie) return
    setStatus("loading")
    setDownloadUrl(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "freebie",
          lang: language,
          name: formData.name.trim(),
          email: formData.email.trim(),
          freebieId: selectedFreebie.id,
          website: formData.website,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.downloadUrl) {
        setStatus("error")
        return
      }

      const localUrl =
        data.kind === "pdf" && selectedFreebie.delivery.kind === "pdf"
          ? `${window.location.origin}${selectedFreebie.delivery.path}`
          : data.downloadUrl

      setDownloadUrl(localUrl)
      setDownloadKind(data.kind)
      setUnlockedIds((prev) => [...prev, selectedFreebie.id])
      setStatus("success")

      try {
        triggerDownload(localUrl, data.kind)
      } catch {
        /* download hint still shown in success UI */
      }
    } catch {
      setStatus("error")
    }
  }

  const categoryLabel = (cat: Category) => {
    if (cat === "design") return t("freebiesCategoryDesign")
    if (cat === "training") return t("freebiesCategoryTraining")
    if (cat === "development") return t("freebiesCategoryDevelopment")
    return t("freebiesCategoryAll")
  }

  const freebieCategoryLabel = (cat: Freebie["category"]) => {
    if (cat === "design") return t("freebiesCategoryDesign")
    if (cat === "training") return t("freebiesCategoryTraining")
    return t("freebiesCategoryDevelopment")
  }

  // Hero desk: a folder with three real first pages spilling out (one per
  // category), Mohamed's photo clipped to it, his tools floating around.
  const papers = [
    ["brand-brief-template", "design"],
    ["icebreakers-guide", "training"],
    ["nextjs-supabase-checklist", "development"],
  ] as const
  const tools = [
    ["pantone", "0%", "60%", "-9deg", 30, 0],
    ["app-ps", "84%", "6%", "8deg", 13, 1],
    ["app-ai", "92%", "40%", "-8deg", 9, 2],
    ["app-claude", "6%", "8%", "-6deg", 11, 3],
  ] as const

  return (
    <div className="ep ep-free">
      <section className="ep-wrap ep-hero">
        <div className="ep-hero-txt">
          <p className="ep-mono ep-kicker">({t("freebies.title")})</p>
          <h1 className="ep-h1">
            {t("freebies.heroTitle")} <span className="ep-g">{t("freebies.heroHighlight")}</span>
          </h1>
          <p className="ep-lede">{t("freebies.subtitle")}</p>
          <p className="ep-proof"><span className="he-dot" aria-hidden />{t("freebies.socialProof")}</p>
        </div>

        <div className="ep-desk-wrap">
          <div className="ep-desk ep-fdesk" aria-hidden>
            <div className="ep-fold">
              <span className="ep-fold-back" />
              <span className="ep-fold-tab">{t("freebies.title")}</span>
              {papers.map(([id], k) => (
                <span key={id} className={`ep-paper ep-paper-${k + 1}`}>
                  <Image src={`/images/freebies/previews/${id}.jpg`} alt="" width={360} height={509} sizes="(max-width: 760px) 30vw, 170px" priority={k === 0} />
                  <span className="ep-ptag">({String(k + 1).padStart(2, "0")})</span>
                </span>
              ))}
              <span className="ep-fold-front">
                <span className="ep-clip">
                  <Image src="/images/photos/dhia-main.png" alt="" width={160} height={170} sizes="80px" />
                </span>
              </span>
            </div>
            {tools.map(([f, x, y, r, w, i]) => (
              <span key={f} className="ep-objw" style={{ "--x": x, "--y": y, "--w": `${w}%` } as React.CSSProperties}>
                <Image src={`/img/e/${f}.webp`} alt="" width={320} height={320} sizes="(max-width: 760px) 30vw, 160px" className={f.startsWith("app-") ? "ep-obj ep-app" : "ep-obj"} style={{ "--r": r, "--i": i } as React.CSSProperties} />
              </span>
            ))}
          </div>
          <p className="ep-legend" aria-hidden>
            {papers.map(([id, cat], k) => (
              <span key={id}>({String(k + 1).padStart(2, "0")}) {freebieCategoryLabel(cat)}</span>
            ))}
          </p>
        </div>
      </section>

      <section id="freebies-grid" className="ep-wrap ep-sec ep-fsec scroll-mt-24">
        <div className="ep-chips" role="group">
          {(["all", "design", "training", "development"] as Category[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className="ep-chip"
            >
              {categoryLabel(cat)}
              <span className="ep-chip-n">
                {cat === "all" ? freebies.length : freebies.filter((f) => f.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        <div ref={freebiesGridRef} className="ep-grid">
          {filtered.length === 0 ? (
            <p className="ep-empty">{t("freebies.empty")}</p>
          ) : (
            filtered.map((freebie, i) => {
              const isUnlocked = unlockedIds.includes(freebie.id)
              return (
                <div
                  key={freebie.id}
                  className="ep-card ep-fcard"
                  onClick={() => !isUnlocked && setSelectedFreebie(freebie)}
                >
                  <div className="ep-fcard-img">
                    {freebie.bgImage ? (
                      <Image
                        src={freebie.bgImage}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 340px"
                        className="object-cover"
                        // First card is the page's largest image below the hero.
                        priority={i === 0}
                      />
                    ) : (
                      // No photo for this one: a plain sheet of template tiles,
                      // not a fake screenshot of the real file.
                      <span className="ep-tiles" aria-hidden>
                        <i /><i /><i /><i /><i /><i />
                      </span>
                    )}
                    {/* Real first page of the PDF (built by
                        scripts/build-freebie-previews.sh). */}
                    {freebie.delivery.kind === "pdf" && (
                      <span className="ep-fcard-page">
                        <Image src={pdfPreview(freebie.delivery.path)} alt="" width={360} height={509} sizes="110px" className="h-auto w-full" />
                      </span>
                    )}
                  </div>
                  <div className="ep-fcard-body">
                    <span className="ep-mono">{freebieCategoryLabel(freebie.category)}</span>
                    <h3 className="ep-h3">{freebieText(freebie, "title", t)}</h3>
                    <p className="ep-cardp">{freebieText(freebie, "description", t)}</p>
                    <div className="ep-fmeta">
                      <span className="ep-mono">{freebieText(freebie, "format", t)}</span>
                      <span className="ep-benefit">{freebieText(freebie, "benefit", t)}</span>
                    </div>
                    {isUnlocked ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          const url =
                            freebie.delivery.kind === "canva"
                              ? freebie.delivery.url
                              : `${window.location.origin}${freebie.delivery.path}`
                          triggerDownload(url, freebie.delivery.kind)
                        }}
                        className="he-pill ep-fbtn"
                      >
                        <Download className="h-4 w-4" />
                        {t("freebies.downloadAgain")}
                      </button>
                    ) : (
                      <button type="button" className="he-pill ep-fbtn">
                        <Lock className="h-3.5 w-3.5" />
                        {t("freebies.unlockBtn")}
                      </button>
                    )}
                  </div>
                </div>
              )
            })
          )}

          {activeCategory === "all" && (
            <div className="ep-card ep-soon">
              <span className="ep-mono">(+)</span>
              <h3 className="ep-h3">{t("freebies.moreComingTitle")}</h3>
              <p className="ep-cardp">{t("freebies.moreComingDesc")}</p>
              {/* Dec 2026: "Notify me" asks for news of new freebies, so it goes
                  to the newsletter signup below, not the footer's call block. */}
              <a href="#newsletter" className="he-pill he-ghost ep-fbtn">
                <Mail className="h-4 w-4" />
                {t("freebies.notifyBtn")}
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Curated learning resources */}
      <section className="ep-wrap ep-sec ep-split ep-learn">
        <div className="ep-sh">
          <p className="ep-mono">({t("freebies.learnMore")})</p>
          <h2 className="ep-h2">{t("freebies.learnSectionTitle")}</h2>
          <p className="ep-note">{t("freebies.learnSectionDesc")}</p>
        </div>

        <div>
          <div className="ep-chips">
            {(["all", "design", "training", "development", "marketing"] as ResourceFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setResourceFilter(cat)}
                aria-pressed={resourceFilter === cat}
                className="ep-chip"
              >
                {t(`resourceFilter.${cat}`)}
              </button>
            ))}
          </div>

          <div ref={resourcesGridRef} className="ep-res">
            {filteredResources.map((resource) => (
              <article key={resource.id} className="ep-resrow">
                {(resource.youtubeId || resource.image) && (
                  <div className="ep-resimg">
                    {resource.youtubeId ? (
                      <YouTubeFacade id={resource.youtubeId} title={t(resource.titleKey)} />
                    ) : (
                      <Image src={resource.image!} alt="" fill sizes="(max-width: 640px) 92vw, 220px" className="object-cover" aria-hidden />
                    )}
                  </div>
                )}
                <div className="ep-resbody">
                  <span className="ep-mono">
                    {resourceCategoryLabel(resource.category, t)} · {resource.type}
                  </span>
                  <h3 className="ep-h3">{t(resource.titleKey)}</h3>
                  <p className="ep-cardp">{t(resource.descriptionKey)}</p>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer" className="ep-link">
                    {resource.type === "youtube" ? t("freebies.watchYoutube") : t("freebies.openResource")}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedFreebie && (
        <div
          className="ep-modal-bg"
          onClick={() => {
            setSelectedFreebie(null)
            setStatus("idle")
            setDownloadUrl(null)
          }}
        >
          <div
            className="ep ep-modal" role="dialog" aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setSelectedFreebie(null)
                setStatus("idle")
                setDownloadUrl(null)
              }}
              className="ep-x"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {status === "success" && downloadUrl ? (
              <div className="ep-ok">
                <p className="ep-mono ep-okline"><CheckCircle className="h-4 w-4" aria-hidden />{freebieText(selectedFreebie, "title", t)}</p>
                <h3 className="ep-h3 ep-mh">{t("freebies.successTitle")}</h3>
                <p className="ep-cardp">{t("freebies.successMsg")}</p>
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => downloadKind && triggerDownload(downloadUrl, downloadKind)}
                  className="he-pill ep-mt"
                >
                  {downloadKind === "canva" ? t("freebies.openTemplate") : t("freebies.downloadNow")}
                </a>
                <p className="ep-note">
                  {t("freebies.emailCopy")} <b>{formData.email}</b>
                </p>

                {/* Implementation-prompts pass (Sep 2026), P15 "Freebies ->
                    conversion path": a quiet next step after the download,
                    not a hard sell -- one line + one outline link to the
                    same Cal.com link used everywhere else on the site. */}
                <div className="ep-nudge">
                  <p className="ep-note">{t("freebies.conversionNudge")}</p>
                  <a
                    href={siteConfig.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="he-pill he-ghost ep-mt"
                  >
                    {t("bookFreeConsultation")}
                  </a>
                </div>
              </div>
            ) : (
              <>
                {selectedFreebie.bgImage ? (
                  <div className="ep-mimg">
                    <Image
                      src={selectedFreebie.bgImage}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <p className="ep-mono">{freebieCategoryLabel(selectedFreebie.category)}</p>
                <h3 className="ep-h3 ep-mh">{selectedFreebie.title}</h3>
                <p className="ep-cardp">{selectedFreebie.description}</p>
                <p className="ep-note">{t("freebies.afterSignup")}</p>

                <form onSubmit={handleUnlock} className="ep-form">
                  <input type="text" name="website" value={formData.website} readOnly tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <input
                    type="text"
                    required
                    placeholder={t("freebies.namePlaceholder")}
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    className="ep-input"
                  />
                  <input
                    type="email"
                    required
                    placeholder={t("freebies.emailPlaceholder")}
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    className="ep-input"
                  />
                  <p className="ep-note ep-tight">{t("freebies.privacyNote")}</p>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="he-pill ep-submit"
                  >
                    {status === "loading" ? (
                      <span className="ep-spin" aria-hidden />
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        {t("freebies.getDownload")}
                      </>
                    )}
                  </button>
                  {status === "error" && (
                    <p className="ep-err">{t("freebies.errorMsg")}</p>
                  )}
                  <p className="ep-note ep-center">{t("freebies.privacy")}</p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
