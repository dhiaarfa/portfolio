import { LLink } from "@/components/l-link"

/** "Dhia Arfa" + the name in Arabic, both in Alexandria. */
export default function Wordmark({ label }: { label: string }) {
  return (
    <LLink href="/" aria-label={label} className="inline-flex min-h-11 items-center gap-3 whitespace-nowrap font-display text-[1.125rem] leading-none" dir="ltr">
      <span className="tracking-[-0.02em]">Dhia Arfa</span>
      <span lang="ar" dir="rtl" className="font-ar">{"ضياء"}</span>
    </LLink>
  )
}