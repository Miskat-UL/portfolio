import { Button } from '../components/ui/Button'
import { Section } from '../components/ui/Section'
import { content } from '../data/content'

/** Closing call to action with an email button. */
export function Contact() {
  const { contact } = content

  return (
    <Section id="contact" title={contact.title}>
      <p className="max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">{contact.text}</p>
      <div className="mt-10">
        <Button link={contact.cta} arrow />
      </div>
    </Section>
  )
}
