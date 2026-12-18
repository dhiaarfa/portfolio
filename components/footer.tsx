"use client"

import { useState } from "react"
import { Link } from "next-view-transitions"
import Image from "next/image"
import { Mail, Linkedin, Instagram, Github, Check, ArrowRight } from "lucide-react"
import { BasedInTunisia } from "@/components/based-in-tunisia"
import { siteConfig } from "@/lib/site-config"
import { useLanguage } from "@/components/language-provider"
import { publishedInsightArticles } from "@/lib/insights"
import { publishedFreebies } from "@/lib/freebies"
import { freebieText } from "@/lib/freebie-i18n"

// "Latest" row (roadmap: give people a reason to scroll to the footer).
// Picked at build time from the content files, so it updates by itself
// whenever an article or freebie is added: newest article by its updated
// or published date, newest freebie = last one added to the catalog.
const latestArticle = [...publishedInsightArticles()].sort((a, b) =>
  (b.updated ?? b.date).localeCompare(a.updated ?? a.date),
)[0]
const newestFreebie = publishedFreebies().at(-1)

type FooterProps = {
  // Contextual conversion copy per discipline page (audit finding, Sep
  // 2026): the CTA band used to say the same generic "Ready to start a
  // project?" everywhere. Left undefined (home, /freebies, /insights,
  // /case-study/*), it keeps that original generic copy exactly as before.
  variant?: "design" | "training" | "development"
}

const variantCopyKeys = {
  design: { heading: "footerReadyProjectDesign", sub: "footerCallShortDesign" },
  training: { heading: "footerReadyProjectTraining", sub: "footerCallShortTraining" },
  development: { heading: "footerReadyProjectDevelopment", sub: "footerCallShortDevelopment" },
} as const

export default function Footer({ variant }: FooterProps = {}) {
  const { t, language } = useLanguage()
  const heading = t(variant ? variantCopyKeys[variant].heading : "footerReadyProject")
  const subtext = t(variant ? variantCopyKeys[variant].sub : "footerCallShort")
  // "mailto:" links silently do nothing when the visitor's browser/OS has no
  // default mail client configured -- common on a lot of setups -- so this
  // link also copies the address to the clipboard, giving visible feedback
  // (a checkmark + "Copied") even when no mail app actually opens.
  const [emailCopied, setEmailCopied] = useState(false)
  async function handleAltEmailClick() {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 1800)
    } catch {
      // Clipboard can fail (permissions, insecure context); the mailto: href
      // still fires as a normal link click either way.
    }
  }

  return (
    <footer id="contact" className="ft relative w-full text-foreground">
      {/* Dec 2026 new look: the closing call is the page's last big moment.
          Both scripts again, as in the home opening, and a hand that waves
          back on hover. The variant line keeps each role page's own ask. */}
      <div className="ft-band">
        <div className="ft-wrap">
          <p className="ft-kick">{heading}</p>
          <div className="ft-big">
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="ft-talk">
              {language === "fr" ? "Parlons-en" : language === "ar" ? "لنتحدث" : "Let’s talk"}
              <Image src="/img/emoji/waving_hand_3d_default.png" alt="" width={120} height={120} className="ft-wave" aria-hidden />
            </a>
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="ft-talk ft-other" lang={language === "ar" ? "en" : "ar"} aria-hidden tabIndex={-1}>
              {language === "ar" ? "Let’s talk" : "لنتحدث"}
            </a>
          </div>
          <div className="ft-under">
            <span>{subtext}</span>
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={handleAltEmailClick}
              className="ft-mail"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden />
                  <span>{t("copiedLabel")} · {siteConfig.email}</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" aria-hidden /> {siteConfig.email}
                </>
              )}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
        <div>
          <p className="ft-name mb-4">{language === "ar" ? "ضياء عرفة" : "Dhia Arfa"}</p>
          <p className="text-muted-foreground text-xs leading-relaxed mb-5">
            {t("footerDesc")}
          </p>
          <div className="flex gap-2.5">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-[12px] font-semibold text-muted-foreground mb-4">{t("navigationTitle")}</p>
          <ul className="space-y-2.5">
            <li><Link href="/" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("home")}</Link></li>
            <li><Link href="/about" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("nav.about")}</Link></li>
            <li><Link href="/designer" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("branding")}</Link></li>
            <li><Link href="/trainer" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("training")}</Link></li>
            <li><Link href="/developer" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("nav.webDev")}</Link></li>
            <li><Link href="/freebies" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("nav.freebies")}</Link></li>
            <li><Link href="/insights" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("nav.insights")}</Link></li>
            <li><Link href="/library" className="text-muted-foreground hover:text-accent text-sm transition-colors">{t("nav.library")}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-semibold text-muted-foreground mb-4">{t("services")}</p>
          <ul className="space-y-2.5">
            {[
              { label: t("footerService1"), href: "/designer#case-studies" },
              { label: t("footerService2"), href: "/designer#case-studies" },
              { label: t("footerService3"), href: "/trainer#training-offers" },
              { label: t("footerService4"), href: "/trainer#training-offers" },
              { label: t("footerService5"), href: "/developer#projects" },
              { label: t("footerService6"), href: "/designer#case-studies" },
              { label: t("footerService7"), href: "/developer#projects" },
              { label: t("bookConsultation"), href: siteConfig.calendlyUrl, external: true },
            ].map(({ label, href, external }) => (
              <li key={label}>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent text-sm transition-colors">
                    {label}
                  </a>
                ) : (
                  <Link href={href} className="text-muted-foreground hover:text-accent text-sm transition-colors">
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-semibold text-muted-foreground mb-4">{t("contact")}</p>
          <div className="space-y-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2.5 text-muted-foreground hover:text-accent text-sm transition-colors"
            >
              <Mail className="w-4 h-4 flex-shrink-0" /> {siteConfig.email}
            </a>
            <div className="flex items-center gap-2.5 text-muted-foreground text-sm">
              <BasedInTunisia />
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="hd-dot" aria-hidden />
              <span className="text-xs font-medium">{t("availableForProjects")}</span>
            </div>
          </div>
        </div>
      </div>

      {(latestArticle || newestFreebie) && (
        <div className="border-t border-border">
          <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-3 sm:gap-8 text-sm">
            {latestArticle && (
              <Link href={`/insights/${latestArticle.slug}`} className="group flex min-w-0 items-baseline gap-2 text-muted-foreground hover:text-accent transition-colors">
                <span className="shrink-0 text-[11px] font-semibold text-accent">{t("footerLatestArticle")}</span>
                <span className="truncate text-foreground group-hover:text-accent">{t(latestArticle.titleKey)}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 self-center rtl:rotate-180" />
              </Link>
            )}
            {newestFreebie && (
              <Link href="/freebies" className="group flex min-w-0 items-baseline gap-2 text-muted-foreground hover:text-accent transition-colors">
                <span className="shrink-0 text-[11px] font-semibold text-accent">{t("footerNewestFreebie")}</span>
                <span className="truncate text-foreground group-hover:text-accent">{freebieText(newestFreebie, "title", t)}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 self-center rtl:rotate-180" />
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-muted-foreground text-xs">
          <span>© 2026 Mohamed Dhia Arfa · {t("allRightsReserved")}</span>
          <Link href="/privacy" className="hover:text-accent transition-colors">{t("footerPrivacyLink")}</Link>
        </div>
      </div>
    </footer>
  )
}
