"use client"

// Dec 2026: every internal link keeps the visitor's language. On /fr and /ar
// pages a plain href="/designer" now points to /fr/designer or /ar/designer
// (when that page has a twin), so clicking around never drops back to English.
// Plain next/link (21 Dec): the animated page transition timed out on slower
// laptops ("Transition was aborted because of timeout in DOM update").
import VTLink from "next/link"
import { usePathname } from "next/navigation"
import { forwardRef, type ComponentProps } from "react"
import { getLocalizedPath } from "@/lib/locale-routes"
import { useLanguage } from "@/components/language-provider"

type Props = ComponentProps<typeof VTLink>

export function localizeHref(href: string, pathname: string): string {
  const m = pathname.match(/^\/(fr|ar)(?=\/|$)/)
  if (!m || !href.startsWith("/") || href.startsWith("//") || /^\/(fr|ar)(\/|$|[?#])/.test(href)) return href
  const hashAt = href.indexOf("#")
  const hash = hashAt >= 0 ? href.slice(hashAt) : ""
  const rest = hashAt >= 0 ? href.slice(0, hashAt) : href
  const qAt = rest.indexOf("?")
  const path = qAt >= 0 ? rest.slice(0, qAt) : rest
  const query = qAt >= 0 ? rest.slice(qAt) : ""
  const loc = getLocalizedPath(path || "/", m[1] as "fr" | "ar")
  return loc ? loc + query + hash : href
}

export const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, ...rest }, ref) {
  const pathname = usePathname() || "/"
  const { language } = useLanguage()
  // A page with no language twin (the 404) follows the language shown on it.
  const from = language !== "en" && !/^\/(fr|ar)(\/|$)/.test(pathname) && getLocalizedPath(pathname, "fr") === null ? `/${language}` : pathname
  const h = typeof href === "string" ? localizeHref(href, from) : href
  return <VTLink ref={ref} href={h} {...rest} />
})

export default Link
