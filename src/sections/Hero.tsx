import { Button } from '../components/ui/Button'
import { content } from '../data/content'

/** First screen: status badge, big name with blinking cursor, tagline, two buttons. */
export function Hero() {
  const { hero } = content

  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pt-24 pb-24 sm:px-12 sm:pt-32 sm:pb-32">
      <p className="mb-8 flex items-center gap-3 font-mono text-sm text-accent">
        <span aria-hidden className="size-2 rounded-full bg-accent" />
        {hero.status}
      </p>

      <h1 className="font-display text-6xl leading-[1.05] font-semibold tracking-tight sm:text-7xl lg:text-8xl">
        {hero.firstName}{' '}
        <span className="inline-block">
          {hero.lastName}
          <span
            aria-hidden
            className="ml-2 inline-block h-[0.7em] w-[0.28em] animate-blink bg-accent-soft align-baseline"
          />
        </span>
      </h1>

      <p className="mt-10 max-w-3xl text-xl leading-relaxed text-muted sm:text-2xl">
        {hero.tagline}
      </p>

      <div className="mt-12 flex flex-wrap gap-5">
        <Button link={hero.primaryCta} arrow />
        <Button link={hero.secondaryCta} variant="outline" />
      </div>
    </section>
  )
}
