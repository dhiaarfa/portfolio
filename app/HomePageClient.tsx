"use client"

import Navbar from "@/components/navbar-new"
import Footer from "@/components/footer"
import HomeE from "@/components/home/home-e"

/** Dec 2026 new look ("two scripts, one person"): the old hero, marquee,
 *  numbered expertise cards, stats band, work stack, logo strip and quote
 *  carousel were replaced by one quieter page, see components/home/home-d.tsx.
 *  The role pages keep the full detail (stats, logos, process). */
export default function HomePageClient() {
  return (
    <div className="w-full min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <HomeE />
      </main>
      <Footer />
    </div>
  )
}
