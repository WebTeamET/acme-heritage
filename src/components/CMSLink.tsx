import Link from 'next/link'

import type { Page } from '@/payload-types'
import { withTrailingSlash } from '@/lib/trailingSlash'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui'

/** Resolvable fields, minus `label` — for callers (e.g. an optional CTA) that only have a href to resolve and render their own label text. */
interface HrefFieldData {
  linkType?: ('url' | 'reference') | null
  url?: string | null
  pageReference?: { relationTo: 'pages'; value: number | Page } | null
  newTab?: boolean | null
  /** Set on Button fields only (see src/fields/Button.ts) — plain nav links never have this. */
  actionType?: ('link' | 'form') | null
  /** The linked `enquiries` doc when `actionType === 'form'`. Empty links to the /enquire index. */
  form?: number | { slug?: string | null } | null
}

interface LinkFieldData extends HrefFieldData {
  label: string
}

interface ButtonFieldData extends LinkFieldData {
  style?: ('text' | 'underline' | 'outline') | null
  variant?: ('white' | 'filled') | null
  enableMobileStyling?: boolean | null
  mobileStyle?: ('text' | 'underline' | 'outline') | null
  mobileVariant?: ('white' | 'filled') | null
}

/**
 * Resolves a NavigationLinks/Button field's url-or-page-reference-or-enquiry shape to an href.
 * Internal hrefs get their trailing slash here, since plain `<a>` renders skip Next's normaliser.
 */
export function resolveHref(link: HrefFieldData): string {
  return withTrailingSlash(resolveRawHref(link))
}

function resolveRawHref(link: HrefFieldData): string {
  if (link.actionType === 'form') {
    const enquiry = link.form
    if (enquiry && typeof enquiry === 'object' && enquiry.slug) return `/enquire/${enquiry.slug}`
    return '/enquire'
  }
  if (link.linkType === 'reference') {
    const page = link.pageReference?.value
    if (!page || typeof page === 'number') return '#'
    return !page.slug || page.slug === 'home' ? '/' : `/${page.slug}`
  }
  return link.url || '#'
}

interface CMSLinkProps {
  link: LinkFieldData
  className?: string
  ariaLabel?: string
}

/** Renders a NavigationLinks field entry as a plain nav link. */
export function CMSLink({ link, className, ariaLabel }: CMSLinkProps) {
  return (
    <Link
      aria-label={ariaLabel ?? link.label}
      className={cn(className)}
      href={resolveHref(link)}
      role="link"
      {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {link.label}
    </Link>
  )
}

interface CMSButtonProps {
  data: ButtonFieldData
  /** Text/underline styles don't carry their own color on the Button field — the calling section
   *  supplies it based on the background it's rendered against. */
  color?: 'brand' | 'white' | 'ink'
  className?: string
  ariaLabel?: string
  hideBreakpointStyle?: boolean
}

function toButtonProps(
  style: ('text' | 'underline' | 'outline') | null | undefined,
  variant: ('white' | 'filled') | null | undefined,
  fallbackColor: 'brand' | 'white' | 'ink',
) {
  return {
    variant: style === 'outline' ? ('outlined' as const) : ('link' as const),
    color:
      style === 'outline'
        ? variant === 'white'
          ? ('white' as const)
          : ('brand' as const)
        : fallbackColor,
  }
}

/**
 * Renders a Button field entry (style/variant/label/link) as the `<Button>` UI primitive. When
 * `enableMobileStyling` is on, renders two buttons — one hidden below the desktop breakpoint, one
 * hidden at/above it — each using its own style/variant (mobile falls back to the desktop values
 * via the field's own hooks, see src/fields/Button.ts).
 */
export function CMSButton({
  data,
  color = 'brand',
  className,
  ariaLabel,
  hideBreakpointStyle = false,
}: CMSButtonProps) {
  const href = resolveHref(data)
  const sharedProps = {
    'aria-label': ariaLabel ?? data.label,
    href,
    ...(data.newTab ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}),
  }

  if (!data.enableMobileStyling) {
    const { variant, color: resolvedColor } = toButtonProps(data.style, data.variant, color)
    return (
      <Button as="a" className={className} color={resolvedColor} variant={variant} {...sharedProps}>
        {data.label}
      </Button>
    )
  }

  const desktop = toButtonProps(data.style, data.variant, color)
  const mobile = toButtonProps(
    data.mobileStyle ?? data.style,
    data.mobileVariant ?? data.variant,
    color,
  )

  return (
    <>
      <Button
        as="a"
        className={cn(className, hideBreakpointStyle ? '' : 'max-1023:hidden!', 'mobile-cta')}
        color={desktop.color}
        variant={desktop.variant}
        {...sharedProps}
      >
        {data.label}
      </Button>
      <Button
        as="a"
        className={cn(className, hideBreakpointStyle ? '' : '1023:hidden!', 'desktop-cta')}
        color={mobile.color}
        variant={mobile.variant}
        {...sharedProps}
      >
        {data.label}
      </Button>
    </>
  )
}
