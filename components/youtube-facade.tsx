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
      className="group absolute inset-0 h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={t("videoPlayLabel", { title })}
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover"
        unoptimized
      />
      <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" aria-hidden />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg transition-transform group-hover:scale-105" aria-hidden>
        <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
      </span>
      <span className="absolute bottom-2 start-2 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-medium text-white" aria-hidden>
        {t("videoLoadsFromYoutube")}
      </span>
    </button>
  )
}
