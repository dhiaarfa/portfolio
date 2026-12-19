"use client"

import { faqs } from "@/lib/faqs"

// This full accordion section is no longer rendered on the homepage (see
// lib/faqs.ts), the same questions now surface as one-at-a-time
// suggestions inside the floating AI assistant instead. Left in place,
// unused, in case a dedicated FAQ page or section is wanted again later.
// Look E (Dec 2026): same hairline accordion as components/track-faq.tsx.

export default function FAQSection() {
  return (
    <section id="faq" className="es-wrap es-sec es-faq">
      <div className="es-faq-head">
        <p className="es-mono">FAQ</p>
        <h2 className="es-h2"><b>Frequently Asked Questions</b></h2>
        <p className="es-lede">
          Quick answers to common questions. Still have questions?{" "}
          <a href="#contact" className="es-ul">Get in touch</a>.
        </p>
      </div>
      <div className="es-acc">
        {faqs.map((faq, index) => (
          <details key={index} className="es-qa">
            <summary>
              <span className="es-mono">({String(index + 1).padStart(2, "0")})</span>
              <span className="es-q">{faq.question}</span>
              <span className="es-plus" aria-hidden />
            </summary>
            <p className="es-a">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
