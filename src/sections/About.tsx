import { useState } from 'react'
import { Section } from '../components/ui/Section'
import { SocialIcon } from '../components/ui/SocialIcon'
import { content } from '../data/content'

/** Photo, short bio, and social links. */
export function About() {
  const { about, site } = content

  return (
    <Section id="about" title={about.title}>
      <ProfilePhoto src={about.photo} name={site.name} />

      <p className="mt-10 max-w-3xl text-xl leading-relaxed sm:text-2xl">{about.bio}</p>

      <ul className="mt-10 flex flex-wrap gap-x-9 gap-y-4 font-mono text-muted">
        {about.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              {...(link.href.startsWith('http') && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
              className="flex items-center gap-3 transition-colors hover:text-ink"
            >
              <SocialIcon kind={link.kind} className="size-5" />
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Square photo. Falls back to initials if the image is missing or fails to load. */
function ProfilePhoto({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false)
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <div className="size-36 overflow-hidden rounded-lg border border-tint-line bg-tint sm:size-44">
      {failed ? (
        <span className="flex size-full items-center justify-center font-display text-4xl text-muted">
          {initials}
        </span>
      ) : (
        <img
          src={src}
          alt={`Portrait of ${name}`}
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  )
}
