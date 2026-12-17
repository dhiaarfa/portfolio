"use client"

import type { ComponentProps } from "react"
import { Link } from "next-view-transitions"
import { useLanguage } from "@/components/language-provider"
import { getLocalizedPath } from "@/lib/locale-routes"

/** Internal link that stays in the visitor's language: on /fr, "/designer"
 *  goes to "/fr/designer". Paths without a translated twin, and bare #hashes,
 *  are left alone. */
export function useLocalHref() {
  const { language } = useLanguage()
  return (href: string) => {
    if (!href.startsWith("/")) return href
    const [, path, rest] = href.match(/^([^?#]*)(.*)$/)!
    return (getLocalizedPath(path, language) ?? path) + rest
  }
}

export function LLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const local = useLocalHref()
  return <Link href={local(href)} {...props} />
}