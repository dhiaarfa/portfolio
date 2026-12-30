"use client"

import { Link } from "@/components/locale-link"
import Image from "next/image"
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { PhotoProvider, PhotoView } from "react-photo-view"
import "react-photo-view/dist/react-photo-view.css"

/* Real pixel sizes of every image the case studies use, so frames keep each
   picture's own shape (no crop, no layout shift) instead of a forced 16:10. */
export const IMAGE_DIMS: Record<string, [number, number]> = {
  "/images/projects/2026/elb-01.jpg": [1400, 875],
  "/images/projects/2026/elb-04.jpg": [1400, 994],
  "/images/projects/2026/elb-05.jpg": [1400, 1330],
  "/images/projects/2026/elb-07.jpg": [1400, 1751],
  "/images/projects/2026/elb-09.jpg": [1400, 1407],
  "/images/projects/2026/elb-11.jpg": [1400, 1924],
  "/images/projects/2026/elb-12.jpg": [1400, 1042],
  "/images/projects/2026/elb-14.jpg": [1400, 952],
  "/images/projects/2026/elb-18.jpg": [1400, 1925],
  "/images/projects/2026/meetup-01.jpg": [1400, 790],
  "/images/projects/2026/meetup-02.jpg": [1400, 1290],
  "/images/projects/2026/meetup-04.jpg": [1400, 1180],
  "/images/projects/2026/meetup-05.jpg": [1400, 1000],
  "/images/projects/2026/meetup-09.jpg": [1400, 640],
  "/images/projects/2026/meetup-12.jpg": [1400, 882],
  "/images/projects/2026/meetup-14.jpg": [1400, 872],
  "/images/projects/2026/meetup-16.jpg": [1400, 1000],
  "/images/projects/2026/meetup-17.jpg": [1400, 820],
  "/images/projects/2026/onespace-01.jpg": [1400, 933],
  "/images/projects/2026/onespace-03.jpg": [1400, 788],
  "/images/projects/2026/onespace-05.jpg": [1400, 1138],
  "/images/projects/2026/onespace-07.jpg": [1400, 875],
  "/images/projects/2026/onespace-10.jpg": [1400, 1196],
  "/images/projects/2026/onespace-11.jpg": [1400, 963],
  "/images/projects/2026/onespace-15.jpg": [1400, 933],
  "/images/projects/2026/onespace-18.jpg": [1400, 933],
  "/images/projects/2026/onespace-22.jpg": [1400, 957],
  "/images/projects/2026/tafani-01.jpg": [1400, 933],
  "/images/projects/2026/tafani-02.jpg": [1400, 788],
  "/images/projects/2026/tafani-04.jpg": [1400, 933],
  "/images/projects/2026/tafani-05.jpg": [1400, 933],
  "/images/projects/2026/tafani-07.jpg": [1400, 933],
  "/images/projects/2026/tafani-08.jpg": [1400, 860],
  "/images/projects/2026/tafani-12.jpg": [1400, 933],
  "/images/projects/2026/tafani-15.jpg": [1400, 932],
  "/images/projects/2026/walmart-01.jpg": [1400, 933],
  "/images/projects/2026/walmart-02.jpg": [1400, 933],
  "/images/projects/2026/walmart-03.jpg": [1400, 788],
  "/images/projects/2026/walmart-05.jpg": [1400, 900],
  "/images/projects/2026/walmart-07.jpg": [1400, 1120],
  "/images/projects/2026/walmart-13.jpg": [1400, 1000],
  "/images/projects/2026/walmart-14.jpg": [1400, 960],
  "/images/projects/2026/walmart-16.jpg": [1400, 933],
  "/images/projects/2026/walmart-17.jpg": [1400, 1000],
  "/images/projects/2026/walmart-20.jpg": [1400, 895],
  "/images/projects/2026/youth-01.jpg": [1400, 1050],
  "/images/projects/2026/youth-02.jpg": [1400, 1250],
  "/images/projects/2026/youth-05.jpg": [1400, 1659],
  "/images/projects/2026/youth-07.jpg": [1400, 1301],
  "/images/projects/2026/youth-10.jpg": [1400, 1115],
  "/images/projects/2026/youth-11.jpg": [1400, 1430],
  "/images/projects/2026/youth-13.jpg": [1400, 1045],
  "/images/projects/2026/youth-15.jpg": [1400, 1200],
  "/images/projects/2026/youth-18.jpg": [1400, 1301],
  "/images/445771850-916829483581375-1053755579034856379-n.png": [1080, 1080],
  "/images/affiche-traveltodo.jpg": [1200, 1593],
  "/images/bdaf-thumbnail.png": [1000, 731],
  "/images/billboard-48x14-ft-mockup-3.jpeg": [4000, 3000],
  "/images/meetuppro-thumbnail.png": [808, 632],
  "/images/one-space-cards.jpg": [6000, 4500],
  "/images/one-space-gold.png": [1080, 1080],
  "/images/one-space-mockup.jpg": [2300, 1534],
  "/images/projects/crit/home.png": [1024, 916],
  "/images/projects/crit/jobs.png": [930, 1024],
  "/images/projects/crit/services.png": [930, 1024],
  "/images/projects/digimytch/analyze-offer.png": [1024, 646],
  "/images/projects/digimytch/dashboard.png": [1024, 894],
  "/images/projects/digimytch/formations.png": [571, 1024],
  "/images/projects/digimytch/kanban.png": [1024, 517],
  "/images/projects/digimytch/landing.png": [660, 630],
  "/images/projects/digimytch/linkedin.png": [981, 1024],
  "/images/projects/digimytch/offers-scored.png": [597, 1024],
  "/images/speranza-benna.jpg": [1080, 1350],
  "/images/tafani-white-png.png": [4267, 4267],
  "/images/bdaf-screenshots/products.png": [617, 1024],
  "/images/bdaf-screenshots/fruits.png": [569, 1024],
  "/projects/crit-tunisie-brand.png": [1080, 1080],
}
export const dimsOf = (src: string): [number, number] => IMAGE_DIMS[src] ?? [1600, 1000]

type Chunk = { kind: "text"; md: string } | { kind: "images"; items: { src: string; alt: string }[] }

const IMG_LINE = /^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/

/** Split one section body into text runs and runs of standalone images. */
function chunk(body: string): Chunk[] {
  const out: Chunk[] = []
  let text: string[] = []
  const flush = () => {
    const md = text.join("\n").trim()
    if (md) out.push({ kind: "text", md })
    text = []
  }
  for (const line of body.split("\n")) {
    const m = line.trim().match(IMG_LINE)
    const last = out[out.length - 1]
    if (m) {
      const pending = text.join("").trim()
      flush()
      const item = { alt: m[1], src: m[2] }
      const prev = out[out.length - 1]
      if (!pending && prev && prev.kind === "images") prev.items.push(item)
      else out.push({ kind: "images", items: [item] })
    } else if (line.trim() === "" && text.length === 0 && last?.kind === "images") {
      // a blank line between two images keeps them in one run
    } else {
      text.push(line)
    }
  }
  flush()
  return out
}

function Figure({ src, alt, pair }: { src: string; alt: string; pair?: boolean }) {
  const [w, h] = dimsOf(src)
  const r = w / h
  const tall = !pair && r < 1.05
  return (
    <figure className={`ew-fig${tall ? " ew-fig--tall" : ""}`} style={{ ["--r" as string]: r.toFixed(3), ["--nw" as string]: `${w}px` }}>
      <PhotoView src={src}>
        <div className="ew-frame">
          <Image
            src={src}
            alt={alt}
            width={w}
            height={h}
            sizes={pair || tall ? "(max-width: 760px) 100vw, 640px" : "(max-width: 1120px) 100vw, 1072px"}
          />
        </div>
      </PhotoView>
    </figure>
  )
}

const md: Components = {
  p: ({ children, node }) => {
    // an image renders a <figure>, which can't sit inside a <p>
    const hasImg = node?.children?.some((c) => c.type === "element" && c.tagName === "img")
    return hasImg ? <div className="ew-p">{children}</div> : <p className="ew-p">{children}</p>
  },
  ul: ({ children }) => <ul className="ew-ul">{children}</ul>,
  ol: ({ children }) => <ol className="ew-ul ew-ol">{children}</ol>,
  li: ({ children }) => <li>{children}</li>,
  strong: ({ children }) => <strong className="ew-strong">{children}</strong>,
  h3: ({ children }) => <h3 className="ew-h3">{children}</h3>,
  table: ({ children }) => (
    <div className="ew-table">
      <table>{children}</table>
    </div>
  ),
  img: ({ src, alt }) => (src ? <Figure src={String(src)} alt={alt ?? ""} pair /> : null),
  a: ({ href, children }) => {
    const url = href ?? "#"
    if (url.startsWith("/")) return <Link href={url} className="ew-a">{children}</Link>
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="ew-a">
        {children}
      </a>
    )
  },
}

const pad = (n: number) => String(n).padStart(2, "0")

export default function WorkCaseStudyBody({ content }: { content: string }) {
  const parts = content.split(/^## /m)
  const intro = parts[0].trim()
  const sections = parts.slice(1).map((s) => {
    const nl = s.indexOf("\n")
    return { title: (nl < 0 ? s : s.slice(0, nl)).trim(), chunks: chunk(nl < 0 ? "" : s.slice(nl + 1)) }
  })

  return (
    <PhotoProvider>
      <div className="ew-body">
        {intro && (
          <div className="ew-lead">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={md}>
              {intro}
            </ReactMarkdown>
          </div>
        )}
        {sections.map((s, i) => (
          <section key={i} className="ew-row">
            {/* h2: the page's h1 is the project title; these are the only heading level in the body */}
            <h2 className="ew-h">
              <span className="ew-htxt">{s.title}</span>
            </h2>
            {s.chunks.map((c, j) =>
              c.kind === "text" ? (
                <div key={j} className="ew-text">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={md}>
                    {c.md}
                  </ReactMarkdown>
                </div>
              ) : c.items.length === 1 ? (
                <Figure key={j} src={c.items[0].src} alt={c.items[0].alt} />
              ) : (
                <div key={j} className="ew-pair">
                  {c.items.map((it) => (
                    <Figure key={it.src} src={it.src} alt={it.alt} pair />
                  ))}
                </div>
              ),
            )}
          </section>
        ))}
      </div>
    </PhotoProvider>
  )
}
