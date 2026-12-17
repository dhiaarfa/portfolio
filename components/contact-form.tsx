"use client"

import React, { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { LLink } from "@/components/l-link"
import { siteConfig } from "@/lib/site-config"
import { useLanguage } from "@/components/language-provider"
import { CONTACT_INTEREST_EVENT } from "@/lib/contact-interest"
import { fromPrice, priceLabel, priceService, type PriceId } from "@/lib/pricing"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Service = "design" | "development" | "training" | "other"
type Field = "name" | "email" | "message"

/** `defaultService` preselects the dropdown for the page the form sits on
 *  (it used to say "Design" even on /trainer and /developer). */
export default function ContactForm({ defaultService = "design" }: { defaultService?: Service }) {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    service: defaultService as string,
    website: "",
  })
  // Inline, per-field errors (roadmap: "validation states look intentional"):
  // toasts alone vanish and never say which field is wrong.
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<Field, string>>>({})
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [errorHint, setErrorHint] = useState("")

  // A price card's "Request a quote" (lib/contact-interest.ts): select its
  // service and start the message with the offer, unless the visitor has
  // already typed something.
  useEffect(() => {
    const onInterest = (e: Event) => {
      const id = (e as CustomEvent<PriceId>).detail
      const offer = `${priceLabel(id, language)} (${fromPrice(id, language, true)})`
      const intro = {
        en: `Hi Dhia, I'm interested in: ${offer}.\n\n`,
        fr: `Bonjour Dhia, je suis intéressé(e) par : ${offer}.\n\n`,
        ar: `مرحباً ضياء، أنا مهتم بـ: ${offer}.\n\n`,
      }[language]
      setFormData((prev) => ({
        ...prev,
        service: priceService(id),
        message: prev.message.trim() ? prev.message : intro,
      }))
      setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 400)
    }
    window.addEventListener(CONTACT_INTEREST_EVENT, onInterest)
    return () => window.removeEventListener(CONTACT_INTEREST_EVENT, onInterest)
  }, [language])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (name in fieldErrors) setFieldErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = () => {
    const errors: Partial<Record<Field, string>> = {}
    if (!formData.name?.trim()) errors.name = t("toastEnterName")
    if (!formData.email?.trim()) errors.email = t("toastEnterEmail")
    else if (!EMAIL_REGEX.test(formData.email.trim())) errors.email = t("toastInvalidEmail")
    if (!formData.message?.trim()) errors.message = t("toastEnterMessage")
    setFieldErrors(errors)
    const first = (["name", "email", "message"] as const).find((f) => errors[f])
    if (first) {
      const firstRef = { name: nameRef, email: emailRef, message: messageRef }[first]
      firstRef.current?.focus()
      return false
    }
    return true
  }

  const fieldProps = (field: Field) => ({
    "aria-invalid": !!fieldErrors[field],
    "aria-describedby": fieldErrors[field] ? `${field}-error` : undefined,
  })
  const fieldError = (field: Field) =>
    fieldErrors[field] ? (
      <p id={`${field}-error`} className="text-sm text-destructive">{fieldErrors[field]}</p>
    ) : null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus("loading")
    setErrorMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          lang: language,
          email: formData.email.trim(),
          subject: formData.service,
          message: formData.message.trim(),
          type: "contact",
          website: formData.website,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setStatus("error")
        setErrorMessage(data.error || t("errorFailedSend"))
        setErrorHint(data.hint || "")
        toast.error(t("toastGenericError"))
        return
      }

      setStatus("success")
      setFormData({ name: "", email: "", message: "", service: defaultService, website: "" })
      toast.success(t("toastMessageSent"))
      setTimeout(() => setStatus("idle"), 5000)
    } catch {
      setStatus("error")
      setErrorMessage(t("errorNetwork"))
      setErrorHint("")
      toast.error(t("toastGenericError"))
    }
  }

  return (
      <form onSubmit={handleSubmit} noValidate className="w-full max-w-2xl space-y-6">
        <input type="text" name="website" value={formData.website} readOnly tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        {/* Name Field */}
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-sm font-medium">
            {t("contactFormNameLabel")}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            ref={nameRef}
            autoComplete="name"
            {...fieldProps("name")}
            value={formData.name}
            onChange={handleChange}
            required
            placeholder={t("contactFormNamePlaceholder")}
            className="field"
            disabled={status === "loading"}
          />
          {fieldError("name")}
        </div>

        {/* Email Field */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-medium">
            {t("contactFormEmailLabel")}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            ref={emailRef}
            autoComplete="email"
            {...fieldProps("email")}
            value={formData.email}
            onChange={handleChange}
            required
            placeholder={t("contactFormEmailPlaceholder")}
            className="field"
            disabled={status === "loading"}
          />
          {fieldError("email")}
        </div>

        {/* Service Type Dropdown */}
        <div className="space-y-1.5">
          <label htmlFor="service" className="block text-sm font-medium">
            {t("contactFormServiceLabel")}
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="field"
            disabled={status === "loading"}
          >
            <option value="design">{t("contactFormServiceDesign")}</option>
            <option value="development">{t("contactFormServiceDevelopment")}</option>
            <option value="training">{t("contactFormServiceTraining")}</option>
            <option value="other">{t("contactFormServiceOther")}</option>
          </select>
        </div>

        {/* Message Field */}
        <div className="space-y-1.5">
          <label htmlFor="message" className="block text-sm font-medium">
            {t("contactFormMessageLabel")}
          </label>
          <textarea
            id="message"
            name="message"
            ref={messageRef}
            {...fieldProps("message")}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder={t("contactFormMessagePlaceholder")}
            rows={5}
            className="field min-h-[160px] resize-y"
            disabled={status === "loading"}
          />
          {fieldError("message")}
        </div>

        {status === "error" && (
          <div role="alert" className="border-s border-destructive ps-4 text-sm">
            <p className="text-destructive">{errorMessage}</p>
            {errorHint && <p className="mt-1 text-muted-foreground">{errorHint}</p>}
          </div>
        )}
        {status === "success" && (
          <div role="status" className="border-s border-accent ps-4 text-sm">
            <p className="font-semibold">{t("contactFormSuccessTitle")}</p>
            <p className="text-muted-foreground">{t("contactFormSuccessDesc")}</p>
          </div>
        )}

        <button type="submit" aria-busy={status === "loading"} disabled={status === "loading" || status === "success"} className="btn-green w-full sm:w-auto sm:min-w-56">
          {status === "loading" ? t("contactFormSending") : status === "success" ? t("contactFormSent") : t("contactFormSendMessage")}
        </button>

        <p className="meta max-w-[60ch]">
          {t("contactFormPrivacyNote")} <LLink href="/privacy" className="link !font-normal">{t("footerPrivacyLink")}</LLink>
        </p>
        <p className="meta max-w-[60ch]">
          {t("contactFormFooterNote")} <a href={`mailto:${siteConfig.email}`} className="link !font-normal" dir="ltr">{siteConfig.email}</a>
        </p>
      </form>
  )
}

const COPY = {
  en: { call: "Or talk it through", callText: "A free 30-minute call, in Arabic, French or English." },
  fr: { call: "Ou parlons-en de vive voix", callText: "Un appel gratuit de 30 minutes, en arabe, en français ou en anglais." },
  ar: { call: "أو لنتحدث مباشرة", callText: "مكالمة مجانية مدتها 30 دقيقة، بالعربية أو الفرنسية أو الإنجليزية." },
} as const

/** The one closing ask of a service page: heading and call link in the
 *  margin, the form beside them. Holds the #contact anchor of the header. */
export function ContactSection({ heading, text, service }: { heading: string; text: string; service: Service }) {
  const { t, language } = useLanguage()
  const c = COPY[language]
  return (
    <section id="contact-form" className="rule section">
      <div id="contact" className="wrap grid12">
        <div className="lg:col-span-5 lg:pe-12">
          <h2>{heading}</h2>
          <p className="mt-4 max-w-[40ch] text-muted-foreground">{text}</p>
          <p className="mt-10 hidden max-w-[34ch] lg:block">
            <span className="block font-semibold">{c.call}</span>
            <span className="block text-muted-foreground">{c.callText}</span>
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">{t("bookFreeConsultation")}</a>
          </p>
        </div>
        <div className="lg:col-span-7"><ContactForm defaultService={service} /></div>
      </div>
    </section>
  )
}
