"use client"

// Counts the first number inside a figure like "1,120+", "+40%" or "15+"
// up from zero the first time it scrolls into view (21 Dec: every figure on
// the site counts up, not only the home and training bands). The final text
// is in the server HTML, nothing counts when the figure is already on screen
// at load, and reduced-motion visitors see the final value straight away.
import { useEffect, useRef, useState } from "react"

const NUM = /(\d[\d,.\s]*\d|\d)/

export function CountUpText({ text, duration = 1.4 }: { text: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(text)
  useEffect(() => {
    const el = ref.current
    const m = text.match(NUM)
    if (!el || !m || m.index === undefined) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    const raw = m[1]
    const target = parseFloat(raw.replace(/[,\s]/g, ""))
    if (!isFinite(target) || target === 0) return
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0
    const grouped = /,/.test(raw)
    const fmt = (v: number) => {
      const s = v.toFixed(decimals)
      return grouped ? Number(s).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : s
    }
    const before = text.slice(0, m.index)
    const after = text.slice(m.index + raw.length)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- arm the count only once we know the figure starts off screen
    setShown(before + fmt(0) + after)
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - t0) / (duration * 1000), 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setShown(p < 1 ? before + fmt(target * eased) + after : text)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { rootMargin: "0px 0px -40px 0px" })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [text, duration])
  return <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>{shown}</span>
}
