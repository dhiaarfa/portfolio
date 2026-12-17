'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Link } from "next-view-transitions"
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe'
import { Calendar, ChevronDown, Gift, Linkedin, Mail, Menu, Search, Sparkles, X } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ThemeToggle } from './theme-toggle'
import { LanguageToggle } from './language-toggle'
import { useLanguage } from './language-provider'
import { siteConfig } from '@/lib/site-config'
import { BehanceMonoIcon, WhatsAppIcon } from '@/lib/brand-icon'
import { ResumeDropdown, ResumeMobileList } from './resume-dropdown'
import { CopyEmailButton } from './copy-email-button'
import { CopyEmailMobileRow } from './copy-email-button'

const navLinks = [
  { labelKey: 'home', href: '/' },
  { labelKey: 'branding', href: '/designer' },
  { labelKey: 'training', href: '/trainer' },
  { labelKey: 'nav.webDev', href: '/developer' },
  { labelKey: 'nav.freebies', href: '/freebies' },
  { labelKey: 'nav.insights', href: '/insights' },
] as const

/** Desktop bar: the three track pages stay top-level, Freebies and
 *  Articles share one "Resources" menu so the bar has room as sections
 *  are added (roadmap: collapse the links into fewer top-level items).
 *  The mobile drawer still lists every page from navLinks. */
const desktopTopLinks = navLinks.slice(0, 4)
const resourceLinks = [
  { labelKey: 'nav.menu.freebies', href: '/freebies' },
  { labelKey: 'nav.insights', href: '/insights' },
] as const

/** Below xl: the three track pages, short labels, always visible. */
const shortNavLinks = [
  { labelKey: 'nav.short.branding', href: '/designer' },
  { labelKey: 'nav.short.training', href: '/trainer' },
  { labelKey: 'nav.short.webDev', href: '/developer' },
] as const

export default function Navbar() {
  const { t, language } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  // /fr/... and /ar/... are the same pages: compare without the locale
  // prefix so the active link and the trainer CTA label work there too.
  const basePath = pathname.replace(/^\/(fr|ar)(?=\/|$)/, "") || "/"
  const resourcesActive = resourceLinks.some(l => basePath === l.href || basePath.startsWith(l.href + '/'))
  const prefersReducedMotion = useReducedMotionSafe()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    // Sync immediately on attach, not just on the next scroll event. Without
    // this, a page that's already scrolled by the time this effect runs
    // (slow hydration, a browser-restored scroll position after refresh, or
    // a quick scroll that finishes before React hooks up) never fires
    // another 'scroll' event, so `scrolled` would stay stuck at its initial
    // `false` forever, a permanently transparent header sitting on top of
    // the page content. This was the "navbar becomes transparent above the
    // content when I scroll" bug.
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Close the drawer on navigation. Adjusted during render (React's
  // recommended "reset state when a value changes" pattern) instead of a
  // useEffect, which rendered once with the stale open drawer first.
  const [prevPathname, setPrevPathname] = useState(pathname)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setOpen(false)
  }
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  // Opens the same floating chat panel FloatingActions renders, that
  // component listens for this event (it's also how the hero's ask bar
  // opens the assistant) rather than the button living where the panel does.
  const openAssistant = () => {
    setOpen(false)
    window.dispatchEvent(new CustomEvent('dhia:ask-ai'))
  }
  // Mobile-parity fix (Sep 2026): the Ctrl/Cmd+K search button in the
  // desktop control cluster is `hidden sm:flex` -- below 640px it
  // disappeared with no equivalent anywhere in the xl:hidden drawer, so
  // search was a feature phone visitors silently couldn't reach at all.
  // Same open/close event as the desktop button, just triggered from here.
  const openSearch = () => {
    setOpen(false)
    window.dispatchEvent(new CustomEvent('dhia:open-search'))
  }

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-[100] -translate-y-20 focus:translate-y-0 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {t("skipToContent")}
      </a>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background,padding,box-shadow] duration-200 ${
          // `open` too: the drawer scrolls under the header, which must not
          // stay transparent over it.
          scrolled || open
            ? 'py-2 bg-white/90 dark:bg-background/90 backdrop-blur-md border-b border-slate-200/50 dark:border-border/50 shadow-sm'
            : 'py-3 bg-transparent'
        }`}
      >
        {/* Was a fixed max-w-6xl (1152px) with a plain flex justify-between
            row. Two real problems with that: (1) on any screen wider than
            ~1200px it left large, static, unused margins that never grew
            with the viewport, not "responsive", just capped; and (2) a
            flex row with justify-between only centers a middle item when
            the two flanking items happen to be equal width. They aren't
            here (the logo block is much narrower than the controls
            cluster), so the nav pill was always sitting left of true
            center, the actual root cause of the recurring "navbar isn't
            centered" reports, independent of the earlier overflow fix.
            A CSS grid with 1fr / auto / 1fr columns fixes both at once:
            the two 1fr edge columns always split the remaining space
            equally (so they grow and shrink fluidly with the viewport —
            no static cap), and an auto-width middle column between two
            equal flexible columns is mathematically centered on the row
            regardless of how wide the logo or controls blocks are. */}
        {/* minmax(0,1fr), not plain 1fr, on both flanking columns. Plain
          `1fr` has an implicit minimum of its content's min-content width,
          so when the two sides hold very different amounts of content (a
          ~200px logo vs an ~800px cluster of controls) each 1fr track
          expands to fit its own content first and only splits the
          LEFTOVER space evenly, that's what was silently pushing the
          centered nav pill ~250px left of true center. minmax(0, 1fr)
          removes that content-based minimum so both tracks are forced to
          the same width regardless of what's inside them, which is what
          actually centers the middle column. */}
      {/* One more layer to that same bug: minmax(0,1fr) sets the COLUMN's
          minimum to 0, but the grid ITEM placed inside each column still
          defaults to min-width:auto (its own content size) unless told
          otherwise. When the right-hand controls cluster's natural content
          width was wider than its equal 1fr share, that default auto
          min-width silently forced the column wider than the left one
          again, undoing the fix above and re-off-centering the nav pill.
          `min-w-0` on both the logo wrapper and the controls wrapper below
          removes that per-item override so the two edge columns actually
          end up pixel-equal, which is what actually centers the middle nav. */}
      {/* Deliberately no longer a perfect 1fr/1fr split (your ask): the logo
          block only ever needs ~200px, but the controls cluster (icons +
          Copy email + Resume + Theme + Language + Book a call) genuinely
          needs more like 600px+ once everything's visible, an even split
          was giving both sides the same width regardless, which left the
          controls side cramped (that's what was crowding the Copy email
          pill) while the logo side sat on unused space. 0.7fr/1.3fr keeps
          the same "both sides scale with viewport width" behavior as
          before, just biased toward the side that actually needs it, the
          nav pill shifts left with it since its left edge is wherever the
          logo column ends. */}
      {/* Oct 2026 (Dhia's ask): the centering grid only applies from xl,
          where the middle nav pill actually renders. Below xl that column
          was empty, so the grid auto-placed the controls cluster INTO the
          middle track -- buttons floating mid-bar with a dead gap on the
          right on phones and tablets. Below xl it's now a plain flex row:
          avatar left, everything else packed to the right edge. */}
      {/* Oct 2026: side tracks are content-sized (auto) and the nav pill is
          centred in the space between them. With minmax(0, fr) tracks the
          controls column could shrink below its content, so in French (longer
          labels) the search/CV/email buttons slid over "Articles" at
          1280-1600px. */}
      <div className="max-w-[100rem] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 flex items-center justify-between gap-2 xl:grid xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-3">

          <motion.div
            className="shrink-0 min-w-0 justify-self-start"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92, rotate: -4 }}
          >
            {/* No aria-label override here on purpose: the visible "Dhia" text
                already gives this link a perfectly good accessible name. An aria-label
                of "Home" would silently replace that name for screen-reader users while
                sighted users still see "Dhia", a real WCAG 2.5.3 mismatch that
                showed up in a Lighthouse accessibility audit.
                shrink-0 on this wrapper (and whitespace-nowrap below) keeps the
                name and tagline on one line each, without it, the flex row's
                default shrink behavior could squeeze this block narrower than
                its text and force an awkward mid-word wrap. */}
            <Link href="/" aria-label={t("navHomeLabel")} className="flex items-center gap-2 shrink-0 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shrink-0 ring-2 ring-[color-mix(in_oklab,var(--site-accent)_35%,transparent)]">
                <Image src="/images/photos/dhia-main.png" alt="" width={36} height={36} className="object-cover w-full h-full" priority />
              </div>
              {/* Name + tagline from lg: below that the bar needs the room
                  for the compact page links. French nav labels are longer,
                  so from xl to 2xl (1280-1535px) the avatar stands alone
                  there; otherwise the nav pill ran over the name. */}
              <div className={`hidden lg:block leading-tight shrink-0 ${language === "fr" ? "xl:max-2xl:hidden" : ""}`}>
                <p className="font-display font-bold text-sm text-slate-900 dark:text-white leading-none whitespace-nowrap">{language === "ar" ? "ضياء" : "Dhia"}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-300 font-medium mt-0.5 whitespace-nowrap">{t("navTagline")}</p>
              </div>
            </Link>
          </motion.div>

          {/* The full pill nav + full icon cluster genuinely doesn't fit
              together below ~1280px (7 nav links + logo + 5-9 controls
              easily exceeds 1024px), using `lg` here was the real cause of
              the "navbar overflows / isn't centered" bug. `xl` gives both
              enough room, and the hamburger menu below covers every one of
              these links and controls in the 1024-1279 gap. */}
          <nav aria-label="Main" className="hidden xl:flex justify-self-center items-center gap-0.5 bg-slate-100/90 dark:bg-muted/70 backdrop-blur-sm rounded-2xl px-1.5 py-1 border border-slate-200/60 dark:border-border/60">
            {desktopTopLinks.map(link => {
              const active = basePath === link.href
              return (
                <Link key={link.href} href={link.href}
                  className="relative px-2 py-1.5 rounded-xl text-[12px] xl:text-[13px] font-medium whitespace-nowrap transition-colors duration-150 select-none">
                  {active && (
                    <span className="absolute inset-0 bg-white dark:bg-secondary rounded-xl shadow-sm" />
                  )}
                  <span className={`relative z-10 ${
                    active ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}>
                    {t(link.labelKey)}
                  </span>
                  {active && (
                    <span className="absolute left-1/2 bottom-0.5 z-10 h-[3px] w-3.5 -translate-x-1/2 rounded-full bg-accent" aria-hidden />
                  )}
                </Link>
              )
            })}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className="relative inline-flex items-center gap-1 px-2 py-1.5 rounded-xl text-[12px] xl:text-[13px] font-medium whitespace-nowrap transition-colors duration-150 select-none outline-none focus-visible:ring-2 focus-visible:ring-accent">
                {resourcesActive && <span className="absolute inset-0 bg-white dark:bg-secondary rounded-xl shadow-sm" />}
                <span className={`relative z-10 ${resourcesActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>
                  {t('nav.resources')}
                </span>
                <ChevronDown className="relative z-10 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden />
                {resourcesActive && (
                  <span className="absolute left-1/2 bottom-0.5 z-10 h-[3px] w-3.5 -translate-x-1/2 rounded-full bg-accent" aria-hidden />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="min-w-[11rem] rounded-xl">
                {resourceLinks.map(link => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link
                      href={link.href}
                      className={`cursor-pointer rounded-lg ${basePath.startsWith(link.href) ? 'font-semibold text-accent' : ''}`}
                    >
                      {t(link.labelKey)}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* This cluster's track width is forced equal to the much
              narrower logo track by the centering grid above, so unlike a
              plain flex row, EVERY control added here has to be paid for
              on both sides at once (the logo side wastes matching space
              just to keep the columns equal). Measured in the browser at
              real widths, the previous "show everything from xl (1280) up"
              design overlapped the nav pill anywhere below ~1900px wide —
              i.e. on every common laptop (1366/1440/1536/1600/1728), not
              just small ones. Rather than accept that overlap or give up
              on true centering, the controls are now revealed in tiers,
              each one verified empirically to leave real clearance:
                xl   (1280+): nav + Theme + Language + Book a call only
                1600+:        + Resume
                1900+:        + Behance / LinkedIn / WhatsApp
              Nothing is lost below 1900px, every one of these is still one
              tap away in the xl:hidden mobile menu below. */}
          <div className="flex items-center gap-1 min-w-0 justify-self-end">
            {/* Oct 2026 (Dhia's ask): below xl the three track pages used
                to be reachable only through the hamburger, and most
                visitors never open it -- so they never found out the site
                has more than Home. Compact pill with short labels, shown
                until the full nav pill takes over at xl. */}
            <nav aria-label="Services" className="xl:hidden flex items-center gap-0.5 me-1 bg-slate-100/90 dark:bg-muted/70 backdrop-blur-sm rounded-2xl px-1 py-1 border border-slate-200/60 dark:border-border/60">
              {shortNavLinks.map((link) => {
                const active = basePath === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`px-2.5 max-[359px]:px-1.5 py-1.5 rounded-xl text-[13px] max-[359px]:text-[12px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white dark:bg-secondary shadow-sm text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t(link.labelKey)}
                  </Link>
                )
              })}
            </nav>
            <a
              href={siteConfig.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-[1900px]:flex w-9 h-9 rounded-full items-center justify-center transition-all hover:scale-105 shrink-0 bg-slate-100/90 dark:bg-muted/70 text-slate-600 dark:text-slate-300 ring-1 ring-black/10 dark:ring-white/10 hover:text-slate-900 dark:hover:text-white"
              aria-label={t("navBehanceLabel")}
              title="Behance"
            >
              <BehanceMonoIcon size={16} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-[1900px]:flex w-9 h-9 rounded-full items-center justify-center transition-all hover:scale-105 shrink-0 bg-slate-100/90 dark:bg-muted/70 text-slate-600 dark:text-slate-300 ring-1 ring-black/10 dark:ring-white/10 hover:text-slate-900 dark:hover:text-white"
              aria-label={t("navLinkedinLabel")}
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-[1900px]:flex w-9 h-9 rounded-full items-center justify-center transition-all hover:scale-105 shrink-0 bg-slate-100/90 dark:bg-muted/70 text-slate-600 dark:text-slate-300 ring-1 ring-black/10 dark:ring-white/10 hover:text-slate-900 dark:hover:text-white"
              aria-label={t("navWhatsappLabel")}
              title={t("navWhatsappLabel")}
            >
              <WhatsAppIcon size={17} />
            </a>
            <div className="hidden min-[1900px]:contents">
              <CopyEmailButton />
              <ResumeDropdown />
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("dhia:open-search"))}
              className="hidden md:flex w-9 h-9 rounded-full items-center justify-center transition-all duration-200 hover:scale-105 active:scale-90 shrink-0 bg-slate-100/90 dark:bg-muted/70 text-slate-600 dark:text-slate-300 ring-1 ring-black/10 dark:ring-white/10 hover:text-slate-900 dark:hover:text-white"
              aria-label={t("navSearchShortcut")}
              title={t("navSearchShortcut")}
            >
              <Search className="w-4 h-4" />
            </button>
            {/* Oct 2026 (Dhia's ask): on phones the bar is too tight for
                theme/language plus the page links, so below md they live
                in the hamburger drawer (see the toggles row there). The
                phone-only calendar icon CTA was dropped for the same
                reason -- the hero, drawer and floating actions all already
                carry "Book a free call". */}
            <div className="hidden md:contents">
              <ThemeToggle />
              <LanguageToggle />
            </div>
            {/* CTA copy follows page intent (roadmap): freebies and
                insights visitors are not ready to book a call yet. */}
            {basePath === '/freebies' ? (
              <a
                href="#freebies-grid"
                className="hidden md:inline-flex btn-green text-xs px-3.5 py-2 !rounded-xl !gap-1.5 whitespace-nowrap"
              >
                <Gift className="w-3.5 h-3.5" />
                {t('navCtaGetTemplates')}
              </a>
            ) : basePath === '/insights' ? (
              <a
                href="#newsletter"
                className="hidden md:inline-flex btn-green text-xs px-3.5 py-2 !rounded-xl !gap-1.5 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                {t('navCtaGetPosts')}
              </a>
            ) : (
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex btn-green text-xs px-3.5 py-2 !rounded-xl !gap-1.5 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                {basePath === '/trainer' ? t('bookWorkshop') : t('bookConsultation')}
              </a>
            )}

            {/* w-9 h-9 to match every other control in this cluster (icon
                buttons, theme/language toggles), it was w-10 h-10 before,
                the one visibly oversized button in an otherwise consistent
                36px row. */}
            <button
              type="button"
              onClick={() => setOpen(o => !o)}
              className="xl:hidden w-9 h-9 flex items-center justify-center rounded-full bg-slate-100/90 dark:bg-muted/70 text-slate-600 dark:text-slate-300 ring-1 ring-black/10 dark:ring-white/10 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
              aria-label={t("navMenu")}
              aria-expanded={open}
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            // Sep 30 per Dhia's ask ("navbar in phone mode starts from the
            // top right"): the menu now visibly grows out of the hamburger
            // button itself (which sits at the top-right corner of the
            // header) instead of a generic slide-down-from-top fade, so
            // opening it reads as "coming from that corner" rather than
            // materializing out of nowhere.
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ transformOrigin: "top right" }}
            className="fixed inset-0 z-40 bg-background flex flex-col pt-[68px] overflow-y-auto xl:hidden"
          >
            <nav aria-label="Menu" className="flex flex-col gap-1 px-4 py-4 flex-1">
              {navLinks.map((link) => {
                const active = basePath === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-3 rounded-xl text-base font-semibold ${
                      active
                        ? 'bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-400 pl-6'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-2 top-1/2 h-4 w-1 -translate-y-1/2 rounded-full bg-accent" aria-hidden />
                    )}
                    {t(link.labelKey)}
                  </Link>
                )
              })}
              <a
                href={siteConfig.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200"
              >
                <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-muted flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-300">
                  <BehanceMonoIcon size={15} />
                </span>
                Behance
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200"
              >
                <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-muted flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-300">
                  <Linkedin className="w-3.5 h-3.5" />
                </span>
                LinkedIn
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200"
              >
                <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-muted flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-300">
                  <WhatsAppIcon size={16} />
                </span>
                WhatsApp
              </a>
              <button
                type="button"
                onClick={openSearch}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 text-left"
              >
                <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-muted flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-300">
                  <Search className="w-4 h-4" />
                </span>
                {t("navSearch")}
              </button>
              <button
                type="button"
                onClick={openAssistant}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 text-left"
              >
                <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-muted flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-300">
                  <Sparkles className="w-4 h-4" />
                </span>
                {t("navAskAssistant")}
              </button>
            </nav>
            {/* Theme + language, moved out of the phone header bar. */}
            <div className="md:hidden flex items-center gap-3 px-8 py-3 border-t border-border">
              <ThemeToggle />
              <LanguageToggle />
            </div>
            <div className="border-t border-border pt-1">
              <CopyEmailMobileRow />
              <ResumeMobileList />
            </div>
            <div className="px-4 pb-6 pt-3 border-t border-border">
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer"
                 className="btn-green w-full justify-center py-3.5 !rounded-xl text-base">
                <Calendar className="w-5 h-5" /> {t("bookFreeConsultation")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
