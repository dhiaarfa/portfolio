"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { useLanguage } from "@/components/language-provider"
import { LLink } from "@/components/l-link"
import { LanguageToggle } from "@/components/language-toggle"
import { ThemeToggle } from "@/components/theme-toggle"
import Wordmark from "@/components/wordmark"
import { siteConfig } from "@/lib/site-config"
import { toBasePath } from "@/lib/locale-routes"

/** Four words and one quiet button. Search, theme, socials and CVs live in
 *  the footer; on phones everything is in the full-screen menu. */
const LINKS = [
  { key: "navWork", href: "/designer" },
  { key: "navTraining", href: "/trainer" },
  { key: "navAbout", href: "/about" },
  { key: "navContact", href: "#contact" },
] as const

const MORE = [
  { key: "navWebsites", href: "/developer" },
  { key: "navTemplates", href: "/freebies" },
  { key: "navArticles", href: "/insights" },
] as const

const isActive = (href: string, path: string) =>
  path === href || (href === "/designer" && (path.startsWith("/work/") || path === "/developer"))

export default function Navbar() {
  const { t } = useLanguage()
  const path = toBasePath(usePathname() ?? "/")
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    // Sync on attach too: a restored scroll position fires no scroll event.
    fn()
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])

  // Close the menu on navigation (adjusted during render, not in an effect).
  const [prevPath, setPrevPath] = useState(path)
  if (prevPath !== path) {
    setPrevPath(path)
    setOpen(false)
  }

  const whatsapp = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  const menuItem = "flex min-h-14 items-center border-t border-border font-display text-[1.75rem] leading-tight"
  const menuSmall = "flex min-h-12 items-center text-base"

  return (
    <>
      <a
        href="#main-content"
        className="fixed start-3 top-3 z-[100] -translate-y-24 rounded-md bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition-transform focus:translate-y-0"
      >
        {t("skipToContent")}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-background transition-colors duration-200 ${scrolled ? "border-border" : "border-transparent"}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Wordmark label={t("navHomeLabel")} />

          <nav aria-label={t("navMain")} className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-9">
              {LINKS.map(({ key, href }) => {
                const active = isActive(href, path)
                return (
                  <li key={key}>
                    <LLink
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center text-base decoration-1 underline-offset-[0.4em] hover:underline ${active ? "underline" : ""}`}
                    >
                      {t(key)}
                    </LLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 lg:gap-5">
            <LanguageToggle className="hidden sm:inline-flex" />
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-ink hidden md:inline-flex">
              {t("navBook")}
            </a>

            <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
              <DialogPrimitive.Trigger className="inline-flex min-h-11 items-center text-base font-medium md:hidden">
                {t("navMenu")}
              </DialogPrimitive.Trigger>
              <DialogPrimitive.Portal>
                <DialogPrimitive.Content
                  aria-describedby={undefined}
                  className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-background data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
                >
                  <DialogPrimitive.Title className="sr-only">{t("navMenu")}</DialogPrimitive.Title>
                  <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
                    <Wordmark label={t("navHomeLabel")} />
                    <DialogPrimitive.Close className="inline-flex min-h-11 items-center text-base font-medium">{t("navClose")}</DialogPrimitive.Close>
                  </div>
                  <nav aria-label={t("navMenu")} className="wrap pt-6">
                    <ul className="border-b border-border">
                      {LINKS.map(({ key, href }) => (
                        <li key={key}>
                          <LLink href={href} onClick={() => setOpen(false)} aria-current={isActive(href, path) ? "page" : undefined} className={menuItem}>
                            {t(key)}
                          </LLink>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 grid grid-cols-2 gap-x-6">
                      {MORE.map(({ key, href }) => (
                        <li key={key}>
                          <LLink href={href} onClick={() => setOpen(false)} className={menuSmall}>{t(key)}</LLink>
                        </li>
                      ))}
                      <li>
                        <button type="button" className={menuSmall} onClick={() => { setOpen(false); window.dispatchEvent(new CustomEvent("dhia:open-search")) }}>
                          {t("navSearch")}
                        </button>
                      </li>
                      <li><a href={whatsapp} target="_blank" rel="noopener noreferrer" className={menuSmall}>WhatsApp</a></li>
                      <li><a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className={menuSmall}>LinkedIn</a></li>
                    </ul>
                  </nav>
                  <div className="wrap mt-auto pb-8 pt-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6">
                      <LanguageToggle full />
                      <ThemeToggle className="text-sm" />
                    </div>
                    <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-green w-full">
                      {t("bookFreeConsultation")}
                    </a>
                  </div>
                </DialogPrimitive.Content>
              </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
          </div>
        </div>
      </header>
    </>
  )
}
