"use client"

import { toolsStackGroups, TOOL_GROUP_LABEL_KEYS } from "@/lib/tools-stack"
import { useLanguage } from "@/components/language-provider"

/** Tools as a short list of words per area. Logos of other people's products
 *  say nothing about the work. */
export default function ToolsStackSection({ groups, heading }: { groups: string[]; heading?: string }) {
  const { t, language } = useLanguage()
  return (
    <section aria-labelledby="tools-heading" className="pb-[clamp(72px,9.5vw,144px)]">
      <div className="wrap grid12">
        <h2 id="tools-heading" className="lg:col-span-4">{heading ?? t("toolsStackHeadingCompact")}</h2>
        <dl className="rows lg:col-span-8">
          {toolsStackGroups.filter((g) => groups.includes(g.id)).map((g) => (
            <div key={g.id} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="text-muted-foreground">{t(TOOL_GROUP_LABEL_KEYS[g.id])}</dt>
              <dd>{g.tools.map((tool) => tool.name).join(language === "ar" ? "، " : ", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
