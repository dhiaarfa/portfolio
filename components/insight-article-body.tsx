"use client"

import { LLink } from "@/components/l-link"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { headingId, nodeText } from "@/lib/heading-id"

export default function InsightArticleBody({ content }: { content: string }) {
  return (
    <div className="max-w-[66ch] text-[1.125rem] leading-[1.7] rtl:leading-[2]">
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Rendered as h2, not h3: the page's own <h1> is the article title, and
        // these are the only subsection headings in the article body, h1 -> h3
        // was skipping a level (Lighthouse heading-order / WCAG 1.3.1), and the
        // page's "Related articles" <h2> further down made the mismatch visible
        // in the DOM order too. The markdown source uses "##" to match.
        // ids (Oct 2026): anchor targets for the table of contents and for
        // sharing/deep links (#heading); scroll-mt clears the fixed navbar.
        h2: ({ children }) => (
          <h2 id={headingId(nodeText(children))} className="mb-4 mt-14 !text-[clamp(1.5rem,2.2vw,1.875rem)]">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 id={headingId(nodeText(children))} className="mb-3 mt-10">{children}</h3>
        ),
        // Bulleted lists had no styling at all: Tailwind's reset strips
        // list markers, so the 120+ "- " items across the articles rendered
        // as unmarked, unindented lines.
        ul: ({ children }) => (
          <ul className="mb-6 list-disc space-y-2 ps-6 marker:text-muted-foreground">
            {children}
          </ul>
        ),
        p: ({ children }) => (
          <p className="mb-5">{children}</p>
        ),
        ol: ({ children }) => (
          <ol className="mb-6 list-decimal space-y-2 ps-6 marker:text-muted-foreground">
            {children}
          </ol>
        ),
        li: ({ children }) => <li>{children}</li>,
        blockquote: ({ children }) => (
          <blockquote className="my-10 border-y border-border py-6 font-medium [&>p]:mb-0">
            {children}
          </blockquote>
        ),
        strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
        a: ({ href, children }) => {
          const url = href ?? "#"
          if (url.startsWith("/")) {
            return (
              <LLink href={url} className="link">
                {children}
              </LLink>
            )
          }
          return (
            <a href={url} target="_blank" rel="noopener noreferrer" className="link">
              {children}
            </a>
          )
        },
      }}
    >
      {content}
    </ReactMarkdown>
    </div>
  )
}
