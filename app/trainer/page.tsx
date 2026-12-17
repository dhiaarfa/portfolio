import { safeJsonLd } from "@/lib/html-escape"
import { PERSON_ID } from "@/lib/identity"
import type { Metadata } from "next"
import TrainerClientPage from "./TrainerClientPage"
import { pageMetadata, breadcrumbJsonLd } from "@/lib/page-metadata"
import { SITE_URL, formatStat } from "@/lib/profile"
import { offerCatalogJsonLd, TRAINING_PRICES } from "@/lib/pricing"
import { siteConfig } from "@/lib/site-config"

export const dynamic = "force-static"

export const metadata: Metadata = pageMetadata({
  path: "/trainer",
  // <=60 chars (was 71).
  title: "Certified Youth Trainer in Tunisia | Mohamed Dhia Arfa",
  description:
    `CNFCPP-certified trainer for NGOs, schools and donor-funded youth programmes. ${formatStat("participantsTrained")} participants in Tunisia and Morocco, in Arabic, French and English.`,
  keywords: ["trainer", "CNFCPP certified", "youth development", "leadership training", "Tunisia", "facilitation", "non-formal education", "train the trainer"],
  openGraph: {
    title: "Trainings that change behaviour · Mohamed Dhia Arfa",
    description:
      "Workshops, programmes and train-the-trainer for NGOs, schools and donor-funded youth programmes, with results you can report.",
  },
})

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Mohamed Dhia Arfa",
      jobTitle: "Certified Trainer & Facilitator",
      url: `${SITE_URL}/trainer`,
      image: `${SITE_URL}/images/photos/dhia-red-polo.jpg`,
      knowsLanguage: ["Arabic", "French", "English"],
      sameAs: [siteConfig.linkedin, siteConfig.behance],
    },
    {
      "@type": "Service",
      name: "Youth Development Training & Facilitation",
      provider: { "@type": "Person", "@id": PERSON_ID, name: "Mohamed Dhia Arfa" },
      areaServed: { "@type": "Country", name: "Tunisia" },
      description: `Workshops and train-the-trainer programmes for NGOs and youth organisations. ${formatStat("participantsTrained")} participants trained.`,
      url: `${SITE_URL}/trainer`,
      hasOfferCatalog: offerCatalogJsonLd("Training formats", TRAINING_PRICES),
    },
    {
      "@type": "Course",
      name: "Half-Day Youth Workshop",
      description: "Custom non-formal education workshop for NGOs, schools, and youth clubs.",
      provider: { "@type": "Person", "@id": PERSON_ID, name: "Mohamed Dhia Arfa" },
      inLanguage: ["ar", "fr", "en"],
      url: `${SITE_URL}/trainer#training-offers`,
    },
    breadcrumbJsonLd("Trainer", "/trainer"),
  ],
}

export default function TrainerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <TrainerClientPage />
    </>
  )
}
