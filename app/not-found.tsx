"use client"

import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import { LLink } from "@/components/l-link"
import { useLanguage } from "@/components/language-provider"

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content" className="wrap page-top pb-[clamp(72px,9.5vw,144px)]">
        <h1 className="h-lg max-w-[14ch]">{t("notFoundHeading")}</h1>
        <p className="lead mt-6 max-w-[36em] text-muted-foreground">{t("notFoundDesc")}</p>
        <ul className="rows mt-12 max-w-3xl">
          {([["navWork", "/designer"], ["navTraining", "/trainer"], ["navWebsites", "/developer"]] as const).map(([key, href]) => (
            <li key={href}>
              <LLink href={href} className="flex min-h-16 items-center font-display text-[1.5rem] font-semibold decoration-1 underline-offset-[0.25em] hover:underline">{t(key)}</LLink>
            </li>
          ))}
        </ul>
        <LLink href="/" className="btn-green mt-10">{t("notFoundGoHome")}</LLink>
      </main>
      <Footer />
    </div>
  )
}
