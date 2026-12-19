"use client"

import BrandIcon from "@/lib/brand-icon"
import { toolsStackGroups, TOOL_GROUP_LABEL_KEYS } from "@/lib/tools-stack"
import { useLanguage } from "@/components/language-provider"

/**
 * Tools stack in look E (Dec 2026): a quiet list, one hairline row per
 * group, the group name in mono and each tool as a small one-colour logo
 * with its name. No chips, no boxes. Shared by /designer, /trainer and
 * /developer.
 */
export default function ToolsStackSection({
  compact = false,
  groups,
}: {
  compact?: boolean
  /** Filter to specific group ids, e.g. ["frontend", "backend", "ai"] */
  groups?: string[]
}) {
  const { t } = useLanguage()
  const visibleGroups = groups?.length
    ? toolsStackGroups.filter((g) => groups.includes(g.id))
    : toolsStackGroups

  return (
    <section className="es-wrap es-sec es-tools" aria-labelledby="es-tools-h">
      <p className="es-mono">{t("toolsStackKicker")}</p>
      <h2 id="es-tools-h" className="es-h2">
        <b>{compact ? t("toolsStackHeadingCompact") : t("toolsStackHeading")}</b>
      </h2>
      <ul className="es-tool-rows">
        {visibleGroups.map((group) => (
          <li key={group.id} className="es-tool-row">
            <span className="es-mono">{t(TOOL_GROUP_LABEL_KEYS[group.id] ?? group.label) || group.label}</span>
            <ul className="es-tool-list" dir="ltr">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <BrandIcon slug={tool.slug} size={15} mono className="es-tool-ic" />
                  {tool.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
