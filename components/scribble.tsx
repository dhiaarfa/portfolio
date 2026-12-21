import type { ReactNode } from "react"

/** Hand-drawn lime marks, the same ink as the loop around "build." on the
 *  home page. One mark per page heading, a different stroke on each page. */
const PATHS = {
  loop: "M150 9C112 1 46 4 18 22 -4 37 8 62 52 71c42 8 105 5 133-12 20-13 13-36-16-46C140 3 98 2 70 8",
  under: "M3 58C52 50 118 48 197 55M22 70C72 63 128 62 178 67",
  swash: "M2 62C34 74 78 44 118 58S178 70 198 50",
  zig: "M2 60L22 52 40 64 60 52 80 64 100 52 120 64 140 52 160 64 180 52 198 60",
} as const
export type MarkKind = keyof typeof PATHS

export function Mark({ children, v = "under" }: { children: ReactNode; v?: MarkKind }) {
  return (
    <em className={`mk mk-${v}`}>
      {children}
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden>
        <path pathLength={1} d={PATHS[v]} />
      </svg>
    </em>
  )
}

/** Marks the last word of a phrase (keeps a trailing full stop inside). */
export function MarkLast({ text, v }: { text: string; v?: MarkKind }) {
  const t = text.trim()
  const i = t.lastIndexOf(" ")
  if (i < 0) return <Mark v={v}>{t}</Mark>
  return <>{t.slice(0, i + 1)}<Mark v={v}>{t.slice(i + 1)}</Mark></>
}
