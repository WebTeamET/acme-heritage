import type { CSSProperties } from 'react'

import { cn } from './utils'

/** Shape produced by any block's `stylingTab` (src/fields/styling.ts). */
export type SectionStyling = {
  customId?: string | null
  customClass?: string | null
  desktopStyling?: {
    desktopPaddingTop?: string | null
    desktopPaddingBottom?: string | null
    desktopMarginTop?: string | null
    desktopMarginBottom?: string | null
  } | null
  mobileStyling?: {
    mobilePaddingTop?: string | null
    mobilePaddingBottom?: string | null
    mobileMarginTop?: string | null
    mobileMarginBottom?: string | null
  } | null
}

export type SectionStylingResult = {
  id: string
  className: string
  style: CSSProperties
  css: string | null
}

const MOBILE_BREAKPOINT = '1023px'

const buildDeclarations = (
  pairs: Array<[string, string | null | undefined]>,
  indent: string,
): string =>
  pairs
    .filter((pair): pair is [string, string] => Boolean(pair[1]))
    .map(([property, value]) => `${indent}${property}: ${value};`)
    .join('\n')

/** Style tab → section id, merged classes, and scoped CSS (mobile spacing needs a media query). */
export function buildSectionStyling(
  baseClass: string,
  styling: SectionStyling,
  autoId: string,
): SectionStylingResult {
  const { customId, customClass, desktopStyling: desktop, mobileStyling: mobile } = styling
  const id = customId?.trim() || autoId

  const desktopCSS = buildDeclarations(
    [
      ['padding-top', desktop?.desktopPaddingTop],
      ['padding-bottom', desktop?.desktopPaddingBottom],
      ['margin-top', desktop?.desktopMarginTop],
      ['margin-bottom', desktop?.desktopMarginBottom],
    ],
    '  ',
  )

  const mobileCSS = buildDeclarations(
    [
      ['padding-top', mobile?.mobilePaddingTop],
      ['padding-bottom', mobile?.mobilePaddingBottom],
      ['margin-top', mobile?.mobileMarginTop],
      ['margin-bottom', mobile?.mobileMarginBottom],
    ],
    '    ',
  )

  const blocks: string[] = []
  if (desktopCSS) blocks.push(`#${id} {\n${desktopCSS}\n}`)
  if (mobileCSS) {
    blocks.push(`@media (max-width: ${MOBILE_BREAKPOINT}) {\n  #${id} {\n${mobileCSS}\n  }\n}`)
  }

  return {
    id,
    className: cn(baseClass, customClass),
    style: {},
    css: blocks.length ? blocks.join('\n') : null,
  }
}
