import { Section } from '../components/ui/Section'
import { content } from '../data/content'

/** List of blog posts. Each whole card is a link to the article. */
export function Articles() {
  const { articles } = content

  return (
    <Section id="articles" title={articles.title}>
      <ul className="grid gap-12 md:grid-cols-2">
        {articles.items.map((article) => (
          <li key={article.url}>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="group block">
              <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                {article.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{article.summary}</p>
              <span className="mt-4 inline-block font-mono text-accent transition-transform group-hover:translate-x-1">
                read on {article.source} →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
