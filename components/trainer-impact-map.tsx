"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { INSET_MAPS } from "@/lib/inset-maps"
import {
  DJERBA_OUTLINE,
  MAP_VIEWBOX,
  TUNISIA_OUTLINE,
  internationalLocations,
  projectLonLat,
  tierRadius,
  tunisiaLocations,
} from "@/lib/impact-map-data"

// Catmull-Rom -> cubic Bezier, closed loop -- turns the hand-picked outline
// vertices into a smooth coastline instead of a jagged polygon. Small,
// self-contained, no extra dependency for one decorative path.
function smoothClosedPath(points: { x: number; y: number }[]): string {
  const n = points.length
  if (n < 3) return ""
  const d: string[] = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`]
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d.push(`C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`)
  }
  d.push("Z")
  return d.join(" ")
}

/**
 * Real training/facilitation footprint: Tunisia's governorates (dots sized
 * by how many confirmed events happened there), plus Morocco and Qatar as
 * "beyond Tunisia" cards, plus online/remote sessions -- which get no pin at
 * all (there's no single point for a video call) and instead a pulsing
 * "broadcast" treatment centered on the home base, per Dhia's ask for "a
 * smart trick" to represent the online ones.
 */
export default function TrainerImpactMap() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState<string | null>(null)

  const outlinePath = useMemo(
    () => smoothClosedPath(TUNISIA_OUTLINE.map(([lon, lat]) => projectLonLat(lon, lat))),
    []
  )
  const djerbaPath = useMemo(
    () => smoothClosedPath(DJERBA_OUTLINE.map(([lon, lat]) => projectLonLat(lon, lat))),
    []
  )

  const dots = useMemo(
    () =>
      tunisiaLocations.map((loc) => {
        const { x, y } = projectLonLat(loc.lon, loc.lat)
        return {
          ...loc,
          x,
          y,
          xPct: (x / MAP_VIEWBOX.width) * 100,
          yPct: (y / MAP_VIEWBOX.height) * 100,
          r: tierRadius(loc.tier),
        }
      }),
    []
  )

  const tunisDot = dots.find((d) => d.id === "tunis")!
  const activeDot = dots.find((d) => d.id === activeId) ?? null

  return (
    <section className="et-wrap et-sec" aria-labelledby="impact-map-heading">
      <p className="et-mono">{t("trainerImpactMapEyebrow")}</p>
      <div className="et-head">
        <h2 id="impact-map-heading" className="et-h2"><b>{t("trainerImpactMapTitle")}</b></h2>
        <p className="et-lede">{t("trainerImpactMapDesc")}</p>
      </div>

      <div className="et-map">
        {/* Tunisia map -- SVG is decorative (aria-hidden); interaction is on
            the overlaid HTML buttons so it stays keyboard- and screen-reader-
            accessible. */}
        <div className="et-card et-map-box et-map-row" dir="ltr">
          {/* Morocco and Qatar as small insets, for the trainings held there */}
          <div className="et-insets">
            {([["morocco", "mapLocMorocco"], ["qatar", "mapLocQatar"]] as const).map(([k, key]) => {
              const m = INSET_MAPS[k]
              return (
                <figure key={k} className="et-inset">
                  <svg viewBox={`0 0 ${m.w} ${m.h}`} aria-hidden="true">
                    <path d={m.d} className="et-land" strokeWidth={1.2} />
                    <circle cx={m.pin.x} cy={m.pin.y} r={9} className="et-pin-halo" opacity={0.5} />
                    <circle cx={m.pin.x} cy={m.pin.y} r={4.5} className="et-pin" strokeWidth={2} />
                    <text x={m.pin.x - m.w / 18} y={m.pin.y + m.w / 40} textAnchor="end" fontSize={m.w / 12} strokeWidth={m.w / 55} className="et-inset-city">{m.pin.n}</text>
                  </svg>
                  <figcaption className="et-mono">{t(key)}</figcaption>
                </figure>
              )
            })}
          </div>
          <div className="relative et-map-svg">
            <svg viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`} className="w-full h-auto" aria-hidden="true">
              <path d={outlinePath} className="et-land" strokeWidth={1.2} />
              {/* Djerba, a real island, drawn as its own closed path. */}
              <path d={djerbaPath} className="et-land" strokeWidth={1.2} />
              {/* Online sessions: no pin fits a video call, so a signal
                  radiates from the home base instead of a fake location. */}
              <g transform={`translate(${tunisDot.x} ${tunisDot.y - 46})`}>
                <circle r={3.5} className="et-cast" />
                <circle r={3.5} className="et-cast-ring motion-safe:animate-ping" strokeWidth={1.5} />
                <circle r={9} className="et-cast-ring" strokeOpacity={0.4} strokeWidth={1} />
                <circle r={15} className="et-cast-ring" strokeOpacity={0.22} strokeWidth={1} />
              </g>
              {dots.map((d) => (
                <g key={d.id} transform={`translate(${d.x} ${d.y})`}>
                  <circle r={d.r + 6} className="et-pin-halo" opacity={activeId === d.id ? 0.9 : 0} style={{ transition: "opacity 150ms ease" }} />
                  <circle r={d.r} className="et-pin" strokeWidth={2} />
                </g>
              ))}
            </svg>

            {dots.map((d) => (
              <button
                key={d.id}
                type="button"
                onMouseEnter={() => setActiveId(d.id)}
                onMouseLeave={() => setActiveId((cur) => (cur === d.id ? null : cur))}
                onFocus={() => setActiveId(d.id)}
                onBlur={() => setActiveId((cur) => (cur === d.id ? null : cur))}
                onClick={() => setActiveId((cur) => (cur === d.id ? null : d.id))}
                aria-expanded={activeId === d.id}
                aria-label={`${t(d.nameKey)} — ${t(d.exampleKey)}`}
                className="absolute rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--e-ink)]"
                style={{
                  left: `${d.xPct}%`,
                  top: `${d.yPct}%`,
                  width: `${(d.r + 10) * 2}px`,
                  height: `${(d.r + 10) * 2}px`,
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}

            {activeDot && (
              <div
                role="tooltip"
                className="et-tip"
                style={{
                  left: `${Math.min(78, Math.max(22, activeDot.xPct))}%`,
                  top: `${activeDot.yPct}%`,
                  transform: "translate(-50%, calc(-100% - 14px))",
                }}
              >
                <p>{t(activeDot.nameKey)}</p>
                <p>{t(activeDot.exampleKey)}</p>
              </div>
            )}
          </div>
          <p className="et-mono et-hint">{t("mapTapHint")}</p>
        </div>

        {/* Beyond Tunisia + online, as hairline rows beside the map */}
        <div className="et-places">
          <p className="et-mono">{t("mapBeyondTunisia")}</p>
          {internationalLocations.map((loc) => (
            <div key={loc.id} className="et-place">
              <Image src={loc.flagSrc} alt="" width={loc.flagWidth} height={loc.flagHeight} unoptimized className="block w-[20px] h-auto" aria-hidden />
              <h3>{t(loc.nameKey)}</h3>
              <p>{t(loc.exampleKey)}</p>
            </div>
          ))}
          <div className="et-place">
            <svg className="et-wave" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
              <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
              <path d="M4.6 4.6a4.8 4.8 0 0 0 0 6.8M11.4 4.6a4.8 4.8 0 0 1 0 6.8M2.4 2.4a8 8 0 0 0 0 11.2M13.6 2.4a8 8 0 0 1 0 11.2" strokeLinecap="round" />
            </svg>
            <h3>{t("mapOnlineTitle")}</h3>
            <p>{t("mapOnlineDesc")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
