import { ArrowRight } from 'lucide-react'
import type { Link } from '../../types/content'

type ButtonVariant = 'primary' | 'outline'

interface ButtonProps {
  link: Link
  /** `primary` = filled dark button, `outline` = white with a dark border. */
  variant?: ButtonVariant
  /** Shows a trailing arrow (used on the main call-to-action buttons). */
  arrow?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white hover:bg-ink/85',
  outline: 'border border-ink bg-white text-ink hover:bg-ink hover:text-white',
}

/** Monospace link styled as a button. External URLs open in a new tab. */
export function Button({ link, variant = 'primary', arrow = false }: ButtonProps) {
  const isExternal = link.href.startsWith('http')

  return (
    <a
      href={link.href}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`inline-flex items-center gap-2 rounded-sm px-7 py-4 font-mono text-sm font-medium transition-colors ${variantClasses[variant]}`}
    >
      {link.label}
      {arrow && <ArrowRight aria-hidden className="size-4" />}
    </a>
  )
}
