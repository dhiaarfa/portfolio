"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { AnimatedNumber } from "@/components/ui/animated-number"
import { profileStats } from "@/lib/profile"

type StatKey = keyof typeof profileStats

type Tile = {
  stat: StatKey
  labelKey: string
  detailKey: string
  /** Real photo from the work that produced the number; omit for a text tile. */
  photo?: { src: string; alt: string; position?: string }
  /** Existing translated place label, shown as a chip on photo tiles. */
  placeKey?: string
  /** Grid placement at lg (4 columns). */
  span: string
}

/**
 * Trainer impact wall. Oct 2026: each figure pinned to a real photo from the
 * training work behind it (Voices 4 Peace, TNHRT Hammamet, the IOM hackathon
 * in Doha, a facilitation keynote). Dec 2026 look E: the six figures sit in
 * one dark numbers band like the home's, and the four photos follow as loose
 * printed photos. Every figure reads lib/profile.ts.
 */
const TILES: Tile[] = [
  {
    stat: "participantsTrained",
    labelKey: "impactStatParticipantsLabel",
    detailKey: "impactStatParticipantsDetail",
    photo: { src: "/images/trainer/moment-group.jpg", alt: "Group photo of youth participants at the end of a training programme", position: "center 62%" },
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    stat: "trainingCycles",
    labelKey: "impactStatEventsLabel",
    detailKey: "impactStatEventsDetail",
    photo: { src: "/images/trainer/tnhrt-carthaginian-camp.png", alt: "Participants of the Training New Human Rights Trainers camp in Hammamet", position: "center 60%" },
    placeKey: "ifmsaEventHammamet",
    span: "lg:col-span-2",
  },
  {
    stat: "trainingHours",
    labelKey: "impactStatHoursLabel",
    detailKey: "impactStatHoursDetail",
    span: "",
  },
  {
    stat: "yearsExperience",
    labelKey: "impactStatYearsLabel",
    detailKey: "impactStatYearsDetail",
    span: "",
  },
  {
    stat: "trainingPartners",
    labelKey: "impactStatPartnersLabel",
    detailKey: "impactStatPartnersDetail",
    photo: { src: "/images/trainer/iom-hackathon-doha-2024.png", alt: "Dhia with the Tunisian flag at the IOM Youth and Innovation Hackathon in Doha", position: "center 45%" },
    placeKey: "dohaEventLocation",
    span: "lg:col-span-2",
  },
  {
    stat: "facilitationHours",
    labelKey: "impactStatFacilitationLabel",
    detailKey: "impactStatFacilitationDetail",
    photo: { src: "/images/photos/dhia-stage-arches.jpg", alt: "Dhia on stage under lit arches before a moderated evening session", position: "center 35%" },
    span: "lg:col-span-2",
  },
]

export default function TrainerImpactWall() {
  const { t } = useLanguage()
  const prints = TILES.filter((tile) => tile.photo)

  return (
    <section id="trainer-impact" className="et-wrap et-sec">
      <p className="et-mono">{t("impactMetrics")}</p>
      <h2 className="et-h2"><b>{t("measurableResults")}</b></h2>

      {/* The six figures as one dark band, like the home's numbers band */}
      <div className="et-nums">
        {TILES.map((tile, i) => {
          const s = profileStats[tile.stat]
          return (
            <div key={tile.stat}>
              <span className="et-mono" aria-hidden>(0{i + 1})</span>
              <div className="et-n" dir="ltr">
                <AnimatedNumber value={s.value} suffix={s.suffix} />
              </div>
              <h3>{t(tile.labelKey)}</h3>
              <p>{t(tile.detailKey)}</p>
            </div>
          )
        })}
      </div>

      {/* The real photos behind those numbers, as loose prints */}
      <div className="et-prints">
        {prints.map((tile) => (
          <figure key={tile.stat} className="et-print">
            <span className="et-ph">
              <Image
                src={tile.photo!.src}
                alt={tile.photo!.alt}
                fill
                sizes="(max-width: 1000px) 45vw, 260px"
                style={{ objectPosition: tile.photo!.position ?? "center" }}
              />
            </span>
            <figcaption>
              <span>{t(tile.labelKey)}</span>
              {tile.placeKey && <span>{t(tile.placeKey)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
