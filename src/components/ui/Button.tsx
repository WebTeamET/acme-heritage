import React from 'react'

import { cn } from '@/lib/utils'

type ButtonVariant = 'link' | 'outlined'
type ButtonColor = 'brand' | 'white' | 'ink'

type ButtonProps = {
  variant?: ButtonVariant
  color?: ButtonColor
  className?: string
} & (
  | ({ as?: 'button' } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ as: 'a' } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
)

const variants: Record<ButtonVariant, string> = {
  link: 'btn-link',
  outlined: 'btn-outlined',
}

const variantColors: Record<ButtonVariant, Record<ButtonColor, string>> = {
  link: {
    brand: 'btn-link-brand',
    white: 'btn-link-white',
    ink: 'btn-link-ink',
  },
  outlined: {
    brand: 'btn-outlined-brand',
    white: 'btn-outlined-white',
    ink: 'btn-outlined-ink',
  },
}

/**
 * Brand button. Renders a <button> by default, or an <a> when `as="a"` is set
 * (use for links styled as buttons). `variant` picks the shape, `color` drives
 * text/border/hover-fill via the brand tokens.
 */
export function Button({
  variant = 'outlined',
  color = 'brand',
  className,
  as = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(variants[variant], variantColors[variant]?.[color], className)

  if (as === 'a') {
    return <a className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} />
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} />
  )
}
