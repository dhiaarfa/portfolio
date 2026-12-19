"use client"

import { Link } from "@/components/locale-link"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { headingId, nodeText } from "@/lib/heading-id"

export default function InsightArticleBody({ content }: { content: string }) {
  return (
    <div className="article-prose ep-prose">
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
          <h2 id={headingId(nodeText(children))} className="scroll-mt-24 ep-ph2">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 id={headingId(nodeText(children))} className="scroll-mt-24 ep-ph3">{children}</h3>
        ),
        // Bulleted lists had no styling at all: Tailwind's reset strips
        // list markers, so the 120+ "- " items across the articles rendered
        // as unmarked, unindented lines.
        ul: ({ children }) => (
          <ul className="ep-pul">
            {children}
          </ul>
        ),
        p: ({ children }) => (
          <p className="ep-pp">{children}</p>
        ),
        ol: ({ children }) => (
          <ol className="ep-pol">
            {children}
          </ol>
        ),
        li: ({ children }) => <li>{children}</li>,
        blockquote: ({ children }) => (
          <blockquote className="ep-pq">
            {children}
          </blockquote>
        ),
        strong: ({ children }) => <strong className="ep-pb">{children}</strong>,
        a: ({ href, children }) => {
          const url = href ?? "#"
          if (url.startsWith("/")) {
            return (
              <Link href={url} className="ep-pa">
                {children}
              </Link>
            )
          }
          return (
            <a href={url} target="_blank" rel="noopener noreferrer" className="ep-pa">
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
