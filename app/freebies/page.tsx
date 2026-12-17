import { safeJsonLd } from "@/lib/html-escape"
import type { Metadata } from "next"
import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import NewsletterSection from "@/components/newsletter-section"
import FreebiesClient from "./FreebiesClient"
import { pageMetadata, breadcrumbJsonLd } from "@/lib/page-metadata"

export const metadata: Metadata = pageMetadata({
  path: "/freebies",
  title: "Free Design & Training Resources | Mohamed Dhia Arfa",
  description:
    "Free templates, guides, and tools from Mohamed Dhia, graphic designer and youth trainer based in Tunisia. Download instantly.",
  keywords: ["free design templates", "free training resources", "graphic design freebies", "youth training guides", "Tunisia", "Canva templates", "workshop resources"],
})

const jsonLd = breadcrumbJsonLd("Freebies", "/freebies")

export default function FreebiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <Navbar />
      <main id="main-content">
        <FreebiesClient />
        {/* "Notify me" on the coming-soon card points here (Dec 2026 audit:
            it pointed at the footer's book-a-call block). */}
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  )
}
