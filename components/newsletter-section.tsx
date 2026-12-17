"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"

export default function NewsletterSection() {
  const { t, language } = useLanguage()
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    // Honeypot: hidden from people, so only a script ever fills it in.
    const website = String(new FormData(e.currentTarget).get("website") ?? "")
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "", lang: language, email: email.trim(), message: "Newsletter signup", type: "newsletter", website }),
      })
      if (res.ok) {
        setStatus("success")
        setEmail("")
        setMessage(t("newsletterSuccess"))
      } else {
        setStatus("error")
        setMessage(t("freebies.errorMsg"))
      }
    } catch {
      setStatus("error")
      setMessage(t("newsletterNetworkError"))
    }
  }

  return (
    <section id="newsletter" aria-labelledby="newsletter-heading" className="bg-muted section-tight">
      <div className="wrap grid12 items-end">
        <div className="lg:col-span-6">
          <h2 id="newsletter-heading">{t("getDesignInsights")}</h2>
          <p className="mt-3 max-w-[46ch] text-muted-foreground">{t("newsletterTagline")}</p>
        </div>
        <form onSubmit={submit} className="lg:col-span-5 lg:col-start-8">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <label htmlFor="newsletter-email" className="mb-1.5 block text-sm font-medium">{t("newsletterEmailLabel")}</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id="newsletter-email" type="email" required autoComplete="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} disabled={status === "loading"} className="field" />
            <button type="submit" disabled={status === "loading"} className="btn-ink !min-h-12 shrink-0 !px-6">{status === "loading" ? t("subscribing") : t("subscribe")}</button>
          </div>
          <p className="meta mt-3" role="status">
            {message ? <span className={status === "error" ? "text-destructive" : "font-semibold text-foreground"}>{message}</span> : t("newsletterNoSpam")}
          </p>
        </form>
      </div>
    </section>
  )
}
