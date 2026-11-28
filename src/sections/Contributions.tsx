import { Section } from '../components/ui/Section'
import { content } from '../data/content'

/** Bordered link cards for community profiles (GitHub, Stack Overflow, ...). */
export function Contributions() {
  const { contributions } = content

  return (
    <Section id="contributions" title={contributions.title}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {contributions.items.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-md border border-line p-8 transition-colors hover:border-ink"
            >
              <span className="font-mono text-sm tracking-widest text-muted uppercase">
                {item.platform}
              </span>
              <span className="mt-5 block font-display text-3xl font-medium">
                {item.cta}{' '}
                <span className="inline-block text-accent transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
