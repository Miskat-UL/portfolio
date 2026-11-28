import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { content } from '../../data/content'

/**
 * Sticky top bar with the "M.I" logo.
 * Desktop (md and up): nav links inline. Mobile: hamburger button opens a dropdown menu.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { logo } = content.site

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6 sm:px-12">
        <a
          href="#top"
          onClick={closeMenu}
          className="font-display text-3xl font-semibold tracking-tight"
          aria-label={`${content.site.name} — back to top`}
        >
          {logo.left}
          <span className="text-accent-soft">.</span>
          {logo.right}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8 font-mono text-sm">
            {content.nav.map((item) => (
              <li key={item.target}>
                <a href={`#${item.target}`} className="text-muted transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="-mr-2 p-2 md:hidden"
        >
          {menuOpen ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-y border-line bg-white shadow-lg md:hidden"
        >
          <ul className="flex flex-col px-6 py-4 font-mono">
            {content.nav.map((item) => (
              <li key={item.target}>
                <a
                  href={`#${item.target}`}
                  onClick={closeMenu}
                  className="block py-3 text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
