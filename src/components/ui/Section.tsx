import type { ReactNode } from 'react'
import type { SectionId } from '../../types/content'

interface SectionProps {
  /** Becomes the HTML id, so `#about` links scroll here. */
  id: SectionId
  /** Large serif heading. Omit for sections without a visible title. */
  title?: string
  children: ReactNode
}

/**
 * Shared wrapper for every page section: consistent width, padding,
 * top divider line, and heading style.
 */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-12 sm:py-28">
        {title && (
          <h2 className="mb-12 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  )
}
