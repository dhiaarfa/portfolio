"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { LLink } from "@/components/l-link"
import { LanguageToggle } from "@/components/language-toggle"
import { ThemeToggle } from "@/components/theme-toggle"
import { resumeOptions } from "@/lib/resumes"
import { siteConfig } from "@/lib/site-config"

type FooterProps = {
  /** Closing line for the page's subject. */
  variant?: "design" | "training" | "development"
  /** Pages that end on their own contact form turn the closing block off, so
   *  every page asks once. */
  cta?: boolean
}

const CLOSING = {
  design: "footerClosingDesign",
  training: "footerReadyProjectTraining",
  development: "footerReadyProjectDevelopment",
} as const

const PAGES = [
  { key: "navWork", href: "/designer" },
  { key: "navWebsites", href: "/developer" },
  { key: "navTraining", href: "/trainer" },
  { key: "navAbout", href: "/about" },
  { key: "navArticles", href: "/insights" },
  { key: "navTemplates", href: "/freebies" },
] as const

function CopyEmail() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  // mailto: does nothing when no mail app is set up, so the address can also
  // be copied in one click.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked: the address is still visible and selectable.
    }
  }
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-4">
      <a href={`mailto:${siteConfig.email}`} className="link inline-flex min-h-11 items-center" dir="ltr">{siteConfig.email}</a>
      <button type="button" onClick={copy} className="min-h-11 text-sm text-muted-foreground hover:text-foreground">
        <span aria-live="polite">{copied ? t("copiedLabel") : t("footerCopyEmail")}</span>
      </button>
    </span>
  )
}

export default function Footer({ variant, cta = true }: FooterProps = {}) {
  const { t } = useLanguage()
  const whatsapp = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  const item = "inline-flex min-h-9 items-center hover:underline underline-offset-4 decoration-1"

  return (
    <footer id={cta ? "contact" : undefined} className="rule scroll-mt-0">
      {cta && (
        <div className="wrap section">
          <div className="grid12 items-end">
            <h2 className="h-lg lg:col-span-8">{t(variant ? CLOSING[variant] : "footerClosing")}</h2>
            <div className="lg:col-span-4">
              <p className="mb-6 max-w-[38ch] text-muted-foreground">{t("footerClosingSub")}</p>
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-green mb-2">
                {t("bookFreeConsultation")}
              </a>
              <div><CopyEmail /></div>
            </div>
          </div>
        </div>
      )}

      <div className={`wrap pb-10 ${cta ? "" : "pt-14"}`}>
        <div className={`grid grid-cols-2 gap-x-6 gap-y-10 text-sm md:grid-cols-4 ${cta ? "rule pt-10" : ""}`}>
          <div>
            <p className="meta mb-2">{t("footerPages")}</p>
            <ul>
              {PAGES.map(({ key, href }) => (
                <li key={key}><LLink href={href} className={item}>{t(key)}</LLink></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="meta mb-2">{t("footerElsewhere")}</p>
            <ul>
              {[
                ["LinkedIn", siteConfig.linkedin],
                ["Behance", siteConfig.behance],
                ["Instagram", siteConfig.instagram],
                ["GitHub", siteConfig.github],
                ["WhatsApp", whatsapp],
              ].map(([name, href]) => (
                <li key={name}><a href={href} target="_blank" rel="me noopener noreferrer" className={item}>{name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="meta mb-2">{t("nav.resumes")} (PDF)</p>
            <ul>
              {resumeOptions.map((r) => (
                <li key={r.id}><a href={r.fileUrl} target="_blank" rel="noopener noreferrer" className={item}>{t(r.labelKey)}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="meta mb-2">{t("footerSettings")}</p>
            <ul>
              <li><LanguageToggle className="-ms-2" /></li>
              <li><ThemeToggle className="!min-h-9" /></li>
              <li>
                <button type="button" className="link min-h-9" onClick={() => window.dispatchEvent(new CustomEvent("dhia:open-search"))}>
                  {t("navSearch")}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="meta mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 ps-14 md:ps-0 min-[1500px]:ps-0">
          <p>{"©"} 2026 Mohamed Dhia Arfa. {t("footerTunisia")}.</p>
          <LLink href="/privacy" className={item}>{t("footerPrivacyLink")}</LLink>
        </div>
      </div>
    </footer>
  )
}
