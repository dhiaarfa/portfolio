"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { BookOpen, Briefcase, Palette, Code, FileText, Search } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { useLanguage } from "@/components/language-provider"
import { publishedWorkProjects } from "@/lib/work"
import { publishedInsightArticles } from "@/lib/insights"
import { getLocalizedPath } from "@/lib/locale-routes"

/**
 * Site-wide ⌘K quick search, built on the shadcn `Command` primitives that
 * were already scaffolded (components/ui/command.tsx) but never wired to
 * anything (Master to-do list, Tier 6). Indexes the 4 main pages, the 8
 * case studies, and all published Insights articles; opens with ⌘K / Ctrl+K
 * or the "Search" button in the navbar (see components/navbar-new.tsx).
 */
export default function GlobalSearch() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { t, language } = useLanguage()

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    function onOpen() {
      setOpen(true)
    }
    window.addEventListener("dhia:open-search", onOpen)
    return () => window.removeEventListener("dhia:open-search", onOpen)
  }, [])

  const pages = useMemo(
    () => [
      { label: t("home"), href: "/", icon: Search },
      { label: t("training"), href: "/trainer", icon: BookOpen },
      { label: t("branding"), href: "/designer", icon: Palette },
      { label: t("nav.webDev"), href: "/developer", icon: Code },
      { label: t("nav.freebies"), href: "/freebies", icon: FileText },
      { label: t("nav.insights"), href: "/insights", icon: FileText },
      { label: t("about"), href: "/about", icon: Search },
    ],
    [t]
  )

  const projects = useMemo(
    () =>
      publishedWorkProjects().map((p) => ({
        label: p.title,
        href: `/work/${p.slug}`,
        icon: Briefcase,
      })),
    []
  )

  const articles = useMemo(
    () =>
      publishedInsightArticles().map((a) => ({
        label: t(a.titleKey),
        href: `/insights/${a.slug}`,
        icon: FileText,
      })),
    [t]
  )

  // Dec 2026 audit: results always opened the English page, even from
  // /fr or /ar. They now open the same page in the current language.
  function go(href: string) {
    setOpen(false)
    router.push(getLocalizedPath(href, language) ?? href)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title={t("searchTitle")}
      description={t("searchDescription")}
    >
      <CommandInput placeholder={t("searchPlaceholder")} />
      <CommandList>
        <CommandEmpty>{t("searchEmpty")}</CommandEmpty>
        <CommandGroup heading={t("searchGroupPages")}>
          {pages.map((p) => (
            <CommandItem key={p.href} value={p.label} onSelect={() => go(p.href)}>
              <p.icon />
              <span>{p.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={t("searchGroupCases")}>
          {projects.map((p) => (
            <CommandItem key={p.href} value={p.label} onSelect={() => go(p.href)}>
              <p.icon />
              <span>{p.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading={t("nav.insights")}>
          {articles.map((a) => (
            <CommandItem key={a.href} value={a.label} onSelect={() => go(a.href)}>
              <a.icon />
              <span>{a.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
