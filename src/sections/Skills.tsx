import { Section } from '../components/ui/Section'
import { content } from '../data/content'

/** Tinted card with an intro sentence and a wrap of skill "chips". */
export function Skills() {
  const { skills } = content

  return (
    <Section id="skills" title={skills.title}>
      <div className="rounded-lg border border-tint-line bg-tint p-8 sm:p-11">
        <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{skills.intro}</p>

        <ul className="mt-8 flex flex-wrap gap-4">
          {skills.items.map((skill) => (
            <li
              key={skill}
              className="rounded-sm border border-tint-line bg-white px-5 py-3 font-mono text-sm"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
