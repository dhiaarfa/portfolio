"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { trainerCredentials } from "@/lib/profile"
import TrainerCaseStudiesSection from "@/components/trainer-case-studies-section"

/** Credentials as three white cards (logo, title, issuer, mono year),
 * followed by the case studies (Dec 2026 look E). */
export default function CertificationsSection() {
  const { t } = useLanguage()

  const certifications = trainerCredentials.map((cert) => ({
    title: t(cert.titleKey),
    organization: t(cert.orgKey),
    year: cert.year,
    logo: cert.logo,
  }))

  return (
    <section className="et-wrap et-sec">
      <p className="et-mono">{t("certificationsHeading")}</p>
      <h2 className="et-h2"><b>{t("credentialsAchievements")}</b></h2>

      <div className="et-certs">
        {certifications.map((cert) => (
          <div key={cert.title} className="et-card et-cert">
            <span className="et-cert-logo">
              {cert.logo && <Image src={cert.logo} alt={cert.organization} width={56} height={56} />}
            </span>
            <h3>{cert.title}</h3>
            <p>{cert.organization}</p>
            <span className="et-mono" dir="ltr">{cert.year}</span>
          </div>
        ))}
      </div>

      <TrainerCaseStudiesSection />
    </section>
  )
}
