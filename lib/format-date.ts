import type { Language } from "@/lib/i18n/core"

const LOCALE: Record<Language, string> = { en: "en-GB", fr: "fr-FR", ar: "ar-TN" }

/** "12 October 2026" in the page's language. UTC, so it never shifts a day and
 *  server and browser agree. */
export function formatDate(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(LOCALE[language], { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso))
}
