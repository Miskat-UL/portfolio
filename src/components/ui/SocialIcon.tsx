import { BriefcaseBusiness, Camera, CodeXml, Mail, type LucideProps } from 'lucide-react'
import type { SocialKind } from '../../types/content'

interface SocialIconProps extends LucideProps {
  kind: SocialKind
}

/**
 * Picks the icon for a social link. When a new `SocialKind` is added,
 * the `never` check below fails to compile until a case is added here.
 */
export function SocialIcon({ kind, ...props }: SocialIconProps) {
  switch (kind) {
    case 'instagram':
      return <Camera aria-hidden {...props} />
    case 'linkedin':
      return <BriefcaseBusiness aria-hidden {...props} />
    case 'email':
      return <Mail aria-hidden {...props} />
    case 'github':
      return <CodeXml aria-hidden {...props} />
    default: {
      const unhandled: never = kind
      throw new Error(`No icon for social kind: ${String(unhandled)}`)
    }
  }
}
