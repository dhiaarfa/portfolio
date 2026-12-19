"use client"

import { useState } from "react"
import { CheckCircle2, AlertCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function NewsletterSection() {
  const { t, language } = useLanguage()
  const [email, setEmail] = useState("")
  // Honeypot field: intentionally has no onChange handler and is read-only, a human
  // never changes it, so it should always submit empty. A naive bot script that fills
  // every input programmatically is what this is designed to catch.
  const [website] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setStatus("loading")
    setMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "",
          lang: language,
          email: email.trim(),
          message: "Newsletter signup",
          type: "newsletter",
          website,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus("success")
        setEmail("")
        setMessage(t("newsletterSuccess"))
      } else {
        setStatus("error")
        setMessage(data.error || t("freebies.errorMsg"))
      }
    } catch {
      setStatus("error")
      setMessage(t("newsletterNetworkError"))
    }
  }

  return (
    <section id="newsletter" className="ep ep-news">
      <div className="ep-wrap">
        <div className="ep-news-card">
          <div className="ep-news-txt">
            <h2 className="ep-h2">{t("getDesignInsights")}</h2>
            <p className="ep-note">{t("newsletterTagline")}</p>
            <ul className="ep-news-list">
              {[t("newsletterBenefit1"), t("newsletterBenefit2"), t("newsletterBenefit3")].map((item, k) => (
                <li key={item}>
                  <span className="ep-mono">({String(k + 1).padStart(2, "0")})</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="ep-news-form">
            <form onSubmit={handleSubmit} className="ep-news-row">
              <input type="text" name="website" value={website} readOnly tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                aria-label={t("newsletterEmailLabel")}
                autoComplete="email"
                required
                disabled={status === "loading"}
                className="ep-input"
              />
              <button type="submit" disabled={status === "loading"} className="he-pill ep-submit">
                {status === "loading" ? (
                  <>
                    <span className="ep-spin" aria-hidden />
                    {t("subscribing")}
                  </>
                ) : (
                  t("subscribe")
                )}
              </button>
            </form>
            <p className="ep-note">{t("newsletterNoSpam")}</p>

            {status === "success" && (
              <p className="ep-status ep-status-ok" role="status">
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                {message}
              </p>
            )}
            {status === "error" && (
              <p className="ep-status ep-err" role="alert">
                <AlertCircle className="h-4 w-4" aria-hidden />
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
