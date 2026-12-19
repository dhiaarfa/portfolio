"use client"

import { useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

/**
 * Click-to-load YouTube player (Dec 2026 audit). /freebies used to load six
 * full YouTube players on page load: heavy, and each one contacts YouTube
 * before the visitor chooses to watch. This shows the video's thumbnail and
 * only loads the privacy-enhanced (youtube-nocookie) player on click.
 */
export function YouTubeFacade({ id, title }: { id: string; title: string }) {
  const { t } = useLanguage()
  const [active, setActive] = useState(false)

  if (active) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1`}
        title={title}
        className="absolute inset-0 h-full w-full border-0"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className="ep-yt group absolute inset-0 h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={t("videoPlayLabel", { title })}
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(max-width: 640px) 92vw, 240px"
        className="object-cover"
        unoptimized
      />
      <span className="ep-yt-play" aria-hidden>
        <Play className="h-4 w-4" fill="currentColor" />
      </span>
      <span className="ep-yt-note" aria-hidden>
        {t("videoLoadsFromYoutube")}
      </span>
    </button>
  )
}
