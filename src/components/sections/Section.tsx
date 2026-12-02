import React from 'react'

import { buildSectionStyling, type SectionStyling } from '@/lib/sectionStyling'

type SectionProps = {
  autoId: string
  className?: string
  styling: SectionStyling
  children: React.ReactNode
}

/** Root element for every section: applies the Style tab's id, classes and spacing overrides. */
export function Section({ autoId, className, styling, children }: SectionProps) {
  const { id, className: sectionClass, css } = buildSectionStyling(className ?? '', styling, autoId)

  return (
    <section id={id} className={sectionClass}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      {children}
    </section>
  )
}
