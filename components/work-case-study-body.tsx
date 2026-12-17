"use client"

import Image from "next/image"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { PhotoProvider, PhotoView } from "react-photo-view"
import "react-photo-view/dist/react-photo-view.css"
import { LLink } from "@/components/l-link"

/** Intrinsic sizes, so every picture keeps its own proportions instead of
 *  being cropped to one box. */
const SIZES: Record<string, [number, number]> = {
  "/images/speranza-pasta.jpg": [1950, 2600],
  "/images/speranza-benna.jpg": [1080, 1350],
  "/images/445771850-916829483581375-1053755579034856379-n.png": [1080, 1080],
  "/images/one-space-gold.png": [1080, 1080],
  "/images/one-space-cards.jpg": [2600, 1950],
  "/images/one-space-mockup.jpg": [2300, 1534],
  "/images/affiche-traveltodo.jpg": [1200, 1593],
  "/images/billboard-48x14-ft-mockup-3.jpeg": [2600, 1950],
  "/projects/nakkla.jpg": [2600, 1857],
  "/projects/crit-tunisie-brand.png": [1080, 1080],
}

type MdNode = { type: string; tagName?: string; properties?: { src?: unknown }; children?: MdNode[] }

/** Story text: headings in the margin, text beside them, pictures full width
 *  (.case-body in globals.css). `skipImage` drops the picture already used as
 *  the cover, so no case study shows the same file twice. */
export default function WorkCaseStudyBody({ content, skipImage }: { content: string; skipImage?: string }) {
  return (
    <PhotoProvider>
      <div className="case-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            p: ({ children, node }) => {
              // Markdown wraps a lone image in <p>; a <div> cannot sit inside
              // one, so the image renders without the paragraph.
              const only = (node as MdNode | undefined)?.children?.length === 1 ? (node as MdNode).children![0] : null
              if (only?.type === "element" && only.tagName === "img") {
                return only.properties?.src === skipImage ? null : <>{children}</>
              }
              return <p>{children}</p>
            },
            ul: ({ children }) => <ul className="list-disc space-y-2 ps-5 marker:text-muted-foreground">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal space-y-2 ps-5 marker:text-muted-foreground">{children}</ol>,
            strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
            table: ({ children }) => (
              <div className="case-table !max-w-none overflow-x-auto"><table className="w-full min-w-[480px] text-sm">{children}</table></div>
            ),
            tr: ({ children }) => <tr className="border-b border-border">{children}</tr>,
            th: ({ children }) => <th className="py-3 pe-5 text-start font-semibold">{children}</th>,
            td: ({ children }) => <td className="py-3 pe-5 align-top text-muted-foreground">{children}</td>,
            img: ({ src, alt }) => {
              const s = String(src ?? "")
              if (!s || s === skipImage) return null
              const [w, h] = SIZES[s] ?? [1600, 1000]
              const tall = h >= w
              return (
                <PhotoView src={s}>
                  <button type="button" className={`case-img block w-full cursor-zoom-in ${tall ? "lg:!col-span-7 lg:!col-start-5" : ""}`}>
                    <Image src={s} alt={alt ?? ""} width={w} height={h} sizes={tall ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1440px) 1320px, 100vw"} className="h-auto w-full" />
                  </button>
                </PhotoView>
              )
            },
            a: ({ href, children }) => {
              const url = href ?? "#"
              return url.startsWith("/") ? (
                <LLink href={url} className="link">{children}</LLink>
              ) : (
                <a href={url} target="_blank" rel="noopener noreferrer" className="link">{children}</a>
              )
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </PhotoProvider>
  )
}
