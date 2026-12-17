"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { MessageCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

type Msg = { role: "user" | "assistant"; content: string }

const QUESTIONS = {
  en: ["What does a brand identity cost?", "How long does a website take?", "Do you run workshops online?"],
  fr: ["Combien coûte une identité de marque ?", "Combien de temps prend un site web ?", "Animez-vous des ateliers en ligne ?"],
  ar: ["كم تكلفة الهوية البصرية؟", "كم يستغرق إنجاز موقع؟", "هل تقدّم ورشات عن بعد؟"],
} as const

/** Renders a reply with clickable links. Supports only [label](url) and bare
 *  URLs, http(s) or site-relative; no HTML is ever injected. */
const LINK_RE = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)|(https?:\/\/[^\s)]+)/g

function ChatText({ text }: { text: string }) {
  const clean = text.replace(/\*\*(.+?)\*\*/g, "$1")
  const parts: ReactNode[] = []
  let last = 0
  for (const m of clean.matchAll(LINK_RE)) {
    const start = m.index ?? 0
    if (start > last) parts.push(clean.slice(last, start))
    const href = m[2] ?? m[3]
    parts.push(
      <a key={start} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link break-words">
        {m[1] ?? m[3]}
      </a>
    )
    last = start + m[0].length
  }
  if (last < clean.length) parts.push(clean.slice(last))
  return <>{parts}</>
}

/** The site assistant: a quiet round button, and a small panel when opened.
 *  Nothing pops up by itself. */
export default function FloatingActions() {
  const { t, language } = useLanguage()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Msg[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, loading])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      // The launcher only renders once the panel is gone.
      requestAnimationFrame(() => launcherRef.current?.focus())
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const send = async (text: string) => {
    const content = text.trim()
    if (!content || loading) return
    setError("")
    setInput("")
    const next: Msg[] = [...messages, { role: "user", content }]
    setMessages(next)
    setLoading(true)
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      })
      const data = await res.json()
      if (res.ok) setMessages((prev) => [...prev, { role: "assistant", content: data.reply }])
      else setError(t("chatError"))
    } catch {
      setError(t("chatError"))
    } finally {
      setLoading(false)
    }
  }

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("chatLauncher")}
        title={t("chatLauncher")}
        className="fixed bottom-4 left-4 z-40 flex h-11 w-11 xl:left-1 min-[1400px]:left-2 2xl:left-4 items-center justify-center rounded-full bg-foreground text-background print:hidden"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </button>
    )
  }

  return (
    <div
      role="dialog"
      aria-label={t("chatTitle")}
      className="fixed bottom-4 left-4 z-[55] flex h-[min(70dvh,560px)] w-[calc(100vw-32px)] max-w-[400px] flex-col border border-foreground bg-background"
    >
      <div className="flex shrink-0 items-center justify-between border-b border-border ps-5 pe-4">
        <p className="font-display text-base font-semibold">{t("chatTitle")}</p>
        <button type="button" onClick={() => setOpen(false)} className="link min-h-12 text-sm">{t("navClose")}</button>
      </div>
      <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5 text-base" aria-live="polite">
        <p>{t("chatWelcome")}</p>
        {messages.length === 0 && (
          <ul className="rows text-sm">
            {QUESTIONS[language].map((q) => (
              <li key={q}><button type="button" onClick={() => send(q)} className="w-full py-3 text-start decoration-1 underline-offset-4 hover:underline">{q}</button></li>
            ))}
          </ul>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="ms-auto w-fit max-w-[85%] bg-muted px-4 py-2.5">{m.content}</p>
          ) : (
            <p key={i} className="max-w-[95%] whitespace-pre-line"><ChatText text={m.content} /></p>
          )
        )}
        {loading && <p className="text-muted-foreground">{t("chatThinking")}</p>}
        {error && <p role="alert" className="text-destructive">{error}</p>}
      </div>
      <form className="flex shrink-0 border-t border-border" onSubmit={(e) => { e.preventDefault(); send(input) }}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("chatPlaceholder")}
          aria-label={t("chatPlaceholder")}
          className="min-w-0 flex-1 bg-transparent px-5 py-4 text-base placeholder:text-muted-foreground focus-visible:outline-offset-[-2px]"
        />
        <button type="submit" disabled={loading || !input.trim()} className="px-5 font-semibold disabled:text-muted-foreground">{t("chatSend")}</button>
      </form>
    </div>
  )
}
