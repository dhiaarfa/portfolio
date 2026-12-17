"use client"

import { useMemo, useState } from "react"
import { useLanguage } from "@/components/language-provider"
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

/** Where the sessions took place: Tunisia's governorates on a map (dots sized
 *  by how often), other countries and online sessions as a list beside it. */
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

  const activeDot = dots.find((d) => d.id === activeId) ?? null

  return (
    <section className="wrap section" aria-labelledby="impact-map-heading">
      <div className="grid12">
        <div className="lg:col-span-5">
          <h2 id="impact-map-heading">{t("trainerImpactMapTitle")}</h2>
          <p className="mt-4 max-w-[44ch] text-muted-foreground">{t("trainerImpactMapDesc")}</p>
          <dl className="rows mt-10">
            {internationalLocations.map((loc) => (
              <div key={loc.id} className="py-4">
                <dt className="font-semibold">{t(loc.nameKey)}</dt>
                <dd className="text-muted-foreground">{t(loc.exampleKey)}</dd>
              </div>
            ))}
            <div className="py-4">
              <dt className="font-semibold">{t("mapOnlineTitle")}</dt>
              <dd className="text-muted-foreground">{t("mapOnlineDesc")}</dd>
            </div>
          </dl>
        </div>
        {/* The SVG is decorative; the HTML buttons over it carry the names, so
            the map works with a keyboard and a screen reader. */}
        <div className="lg:col-span-6 lg:col-start-7">
            <div className="mx-auto w-full max-w-[21rem] lg:max-w-[25rem]" dir="ltr">
              <div className="relative">
                <svg
                  viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
                  className="w-full h-auto"
                  aria-hidden="true"
                >
                  <path
                    d={outlinePath}
                    className="fill-muted stroke-foreground"
                    strokeOpacity={0.35}
                    strokeWidth={1}
                  />
                  {/* Djerba -- a real island, rendered as its own separate
                      closed path rather than joined to the mainland ring. */}
                  <path
                    d={djerbaPath}
                    className="fill-muted stroke-foreground"
                    strokeOpacity={0.35}
                    strokeWidth={1}
                  />
                  {dots.map((d) => (
                    <g key={d.id} transform={`translate(${d.x} ${d.y})`}>
                      <circle
                        r={d.r + 5}
                        className="fill-[var(--site-accent)]"
                        opacity={activeId === d.id ? 0.22 : 0}
                        style={{ transition: "opacity 150ms ease" }}
                      />
                      <circle r={d.r} className="fill-[var(--site-accent)] stroke-background" strokeWidth={2} />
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
                    aria-label={`${t(d.nameKey)}: ${t(d.exampleKey)}`}
                    className="absolute rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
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
                    className="pointer-events-none absolute z-10 w-max max-w-[200px] border border-foreground bg-background px-3 py-2"
                    style={{
                      left: `${Math.min(78, Math.max(22, activeDot.xPct))}%`,
                      top: `${activeDot.yPct}%`,
                      transform: "translate(-50%, calc(-100% - 14px))",
                    }}
                  >
                    <p className="text-sm font-semibold">{t(activeDot.nameKey)}</p>
                    <p className="text-xs text-muted-foreground leading-snug mt-0.5">{t(activeDot.exampleKey)}</p>
                  </div>
                )}
              </div>
              <p className="meta mt-4 text-center">{t("mapTapHint")}</p>
            </div>
        </div>
      </div>
    </section>
  )
}
