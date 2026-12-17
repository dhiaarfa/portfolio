import { safeJsonLd } from "@/lib/html-escape"
import { personJsonLd } from "@/lib/identity"
import type React from "react"
import type { Viewport } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import { Alexandria, IBM_Plex_Sans } from "next/font/google"
import { formatStat } from "@/lib/profile"
import { DEFAULT_OG_IMAGE } from "@/lib/page-metadata"
import MotionProvider from "@/components/motion-provider"
import GlobalComponents from "@/components/global-components"
import { Toaster } from "@/components/ui/sonner"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ViewTransitions } from "next-view-transitions"

// Dec 2026: Alexandria is the display voice. One family draws Latin and Arabic,
// so the name and every heading look like one hand in both scripts. IBM Plex
// Sans stays for body text. Both are self-hosted by next/font.
const alexandria = Alexandria({
  subsets: ["latin", "arabic"],
  variable: "--font-alexandria",
  display: "swap",
})

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
})

// IBM Plex Sans Arabic is self-hosted via @font-face in globals.css, not
// next/font, so it can be preloaded on /ar pages only.
// Result-first fallback description (was a stats-only line). Pages with
// their own metadata override it.
const SITE_DESCRIPTION = `Graphic designer, CNFCPP-certified trainer and web developer in Tunisia: brand identity, trainings for ${formatStat("participantsTrained")} participants, and fast trilingual websites.`

export const metadata = {
  // Sep 30 CRITICAL fix: see lib/profile.ts's SITE_URL comment -- Vercel
  // actually serves www as the primary domain and redirects apex into it,
  // the opposite of what this (and every other canonical URL here) assumed,
  // which produced a live infinite redirect loop on every page.
  metadataBase: new URL("https://www.dhia-portfolio.com"),
  title: {
    default: "Mohamed Dhia Arfa, Designer, Trainer & Developer | Tunisia",
    template: "%s | Mohamed Dhia Arfa",
  },
  description: SITE_DESCRIPTION,
  // Sep 30 SEO expansion: added real technology, field, and organization
  // terms actually used/mentioned across the site (lib/work.ts tools,
  // lib/profile.ts certifications/experience, lib/organization-logos.ts)
  // so the site has a chance to rank for those searches too, not just
  // "Mohamed Dhia Arfa" -- per Dhia's explicit ask.
  keywords: [
    "trainer",
    "youth development",
    "leadership",
    "graphic designer",
    "web developer",
    "Tunisia",
    "training programs",
    "CNFCPP certified",
    "facilitation",
    "non-formal education",
    "brand identity",
    "UI/UX design",
    "Next.js developer",
    "React developer",
    "TypeScript",
    "Supabase",
    "Adobe Illustrator",
    "Zia Studio",
    "AIESEC",
    "IFMSA",
    "Association Youth Clubs",
  ],
  authors: [{ name: "Mohamed Dhia Arfa" }],
  creator: "Mohamed Dhia Arfa",
  publisher: "Mohamed Dhia Arfa",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    // Properly-sized variants (2.5KB/49KB/44KB) instead of serving the
    // full 1024x1024 source (1.17MB) for every icon slot regardless of
    // the size actually requested -- found during a performance sweep.
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  // Site-wide fallback preview (pages without their own metadata, e.g.
  // 404s). Oct 2026: was the old static navy/lime PNG and generic copy;
  // now the same live home card and positioning as the homepage.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.dhia-portfolio.com",
    siteName: "Mohamed Dhia Arfa Portfolio",
    title: "Mohamed Dhia Arfa | Designer · Trainer · Web Developer",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Dhia Arfa | Designer · Trainer · Web Developer",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ViewTransitions>
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${alexandria.variable} ${plexSans.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon-192.png" sizes="any" />
        <link rel="dns-prefetch" href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com" />
        
        {/* Advanced SEO Meta Tags */}
        <meta name="theme-color" content="#F4F2EE" />
        <meta name="color-scheme" content="light dark" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="geo.region" content="TN" />
        <meta name="geo.placename" content="Tunisia" />
        <meta name="author" content="Mohamed Dhia Arfa" />
        <meta name="copyright" content="Mohamed Dhia Arfa" />
        
        {/* Enhanced Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // Built in lib/identity.ts (one source for this schema, /about,
            // /llms.txt and the site chat). Other pages point at it by @id.
            __html: safeJsonLd(personJsonLd()),
          }}
        />
        
        {/* Brand Schema, "Zia" is Mohamed Dhia Arfa's personal design/creative brand name,
            not a separately founded company, so this uses schema.org Brand (not Organization
            with a "founder" relationship) to avoid implying a legal entity that doesn't exist. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@context": "https://schema.org",
              "@type": "Brand",
              // The site calls it "Zia Studio" everywhere visible; "Zia" kept
              // as the alternate name.
              name: "Zia Studio",
              alternateName: "Zia",
              slogan: "Design practice of Mohamed Dhia Arfa",
              url: "https://www.dhia-portfolio.com/designer",
              sameAs: [
                "https://www.instagram.com/zia.studioo/",
                "https://www.linkedin.com/company/104318935",
                "https://www.behance.net/dhiaa",
              ],
            }),
          }}
        />

        {/* WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Mohamed Dhia Arfa Portfolio",
              url: "https://www.dhia-portfolio.com",
              // Fixed Sep 30: this was missing "ar" even though the site has a
              // full Arabic locale (/ar routes, RTL layout, Arabic font) -- a
              // real contradiction between the schema and the actual site.
              inLanguage: ["en", "fr", "ar"],
              author: {
                "@type": "Person",
                name: "Mohamed Dhia Arfa",
              },
            }),
          }}
        />
        {/* Without JavaScript the scroll-in animations never run, so sections
            server-rendered at opacity 0 (framer-motion's initial state) would
            stay invisible. Show them as-is instead. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-w-0 overflow-x-clip antialiased">
        <ThemeProvider
          attribute="class"
          // Light by default (Dec 2026): the work shows true on paper. The key
          // is bumped so saved values from the old dark default do not stick;
          // the toggle in the footer still saves the visitor's own choice.
          defaultTheme="light"
          enableSystem={false}
          storageKey="theme-preference-v4"
          enableColorScheme={true}
          themes={["light", "dark"]}
          disableTransitionOnChange={false}
        >
          <Toaster richColors position="bottom-center" />
          <LanguageProvider>
            <MotionProvider>
              {children}
              <GlobalComponents />
              <Analytics />
              <SpeedInsights />
            </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
    </ViewTransitions>
  )
}
