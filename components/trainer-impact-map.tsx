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
const MERGE_VB = 30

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

  // Dots closer than MERGE_VB (in map units) share one tap target, so every
  // target stays at least 24 px wide and none overlaps another, even on a
  // 320 px phone. Tunis, Ariana and Ben Arous become "Greater Tunis"; any
  // other pair reads as both names. The dots themselves all stay on the map.
  const targets = useMemo(() => {
    const groups: (typeof dots)[] = []
    for (const d of dots) {
      const near = groups.find((g) => g.some((m) => Math.hypot(m.x - d.x, m.y - d.y) < MERGE_VB))
      if (near) near.push(d)
      else groups.push([d])
    }
    const placed = groups.map((members) => {
      const x = members.reduce((a, m) => a + m.x, 0) / members.length
      const y = members.reduce((a, m) => a + m.y, 0) / members.length
      const id = members.some((m) => m.id === "tunis") && members.length > 1 ? "greaterTunis" : members.map((m) => m.id).join("+")
      const desiredPx = members.length > 1 ? 44 : (members[0].r + 10) * 2
      return { id, x, y, desiredPx, members }
    })
    return placed.map((g) => {
      const nearest = Math.min(
        ...placed.filter((o) => o !== g).map((o) => Math.hypot(o.x - g.x, o.y - g.y))
      )
      // Width as a share of the map, so the target shrinks with the map and
      // never reaches its neighbour; capped at the size it would have anyway.
      const maxPct = (nearest / MAP_VIEWBOX.width) * 100
      return {
        ...g,
        xPct: (g.x / MAP_VIEWBOX.width) * 100,
        yPct: (g.y / MAP_VIEWBOX.height) * 100,
        width: `min(${g.desiredPx}px, ${maxPct.toFixed(2)}%)`,
      }
    })
  }, [dots])

  const activeTarget = targets.find((g) => g.id === activeId) ?? null
  const isLit = (id: string) => !!activeTarget?.members.some((m) => m.id === id)
  const targetName = (g: (typeof targets)[number]) =>
    g.id === "greaterTunis" ? t("mapLocGreaterTunis") : g.members.map((m) => t(m.nameKey)).join(", ")
  const targetLabel = (g: (typeof targets)[number]) =>
    g.members.length > 1
      ? `${targetName(g)}: ${g.members.map((m) => `${t(m.nameKey)} (${t(m.exampleKey)})`).join("; ")}`
      : `${t(g.members[0].nameKey)}: ${t(g.members[0].exampleKey)}`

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
                        opacity={isLit(d.id) ? 0.22 : 0}
                        style={{ transition: "opacity 150ms ease" }}
                      />
                      <circle r={d.r} className="fill-[var(--site-accent)] stroke-background" strokeWidth={2} />
                    </g>
                  ))}
                </svg>

                {targets.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onMouseEnter={() => setActiveId(g.id)}
                    onMouseLeave={() => setActiveId((cur) => (cur === g.id ? null : cur))}
                    onFocus={() => setActiveId(g.id)}
                    onBlur={() => setActiveId((cur) => (cur === g.id ? null : cur))}
                    onClick={() => setActiveId(g.id)}
                    aria-expanded={activeId === g.id}
                    aria-label={targetLabel(g)}
                    className="absolute rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
                    style={{
                      left: `${g.xPct}%`,
                      top: `${g.yPct}%`,
                      width: g.width,
                      aspectRatio: "1 / 1",
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                ))}

                {activeTarget && (
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute z-10 w-max max-w-[240px] border border-foreground bg-background px-3 py-2"
                    style={{
                      left: `${Math.min(74, Math.max(26, activeTarget.xPct))}%`,
                      top: `${activeTarget.yPct}%`,
                      transform: "translate(-50%, calc(-100% - 18px))",
                    }}
                  >
                    {activeTarget.id === "greaterTunis" && (
                      <p className="text-sm font-semibold">{targetName(activeTarget)}</p>
                    )}
                    {activeTarget.members.map((m, i) => (
                      <div key={m.id} className={i > 0 || activeTarget.id === "greaterTunis" ? "mt-1.5" : undefined}>
                        <p className={activeTarget.members.length > 1 ? "text-xs font-semibold" : "text-sm font-semibold"}>
                          {t(m.nameKey)}
                        </p>
                        <p className="text-xs text-muted-foreground leading-snug mt-0.5">{t(m.exampleKey)}</p>
                      </div>
                    ))}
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
