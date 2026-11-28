import { content } from '../../data/content'

const year = new Date().getFullYear()

/** Copyright line. The year updates automatically. */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-5xl px-6 py-10 font-mono text-xs text-muted sm:px-12">
        © {year} {content.site.name}. All rights reserved.
      </p>
    </footer>
  )
}
