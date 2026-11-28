/**
 * Types describing everything in `src/data/content.ts`.
 *
 * If you add a field here, TypeScript will point at every place in
 * `content.ts` that needs a value for it.
 */

/** HTML `id` of each page section. Used for nav links (`#about`) and scrolling. */
export type SectionId = 'about' | 'articles' | 'skills' | 'contributions' | 'contact'

/** A clickable text + destination pair (buttons, CTAs). */
export interface Link {
  /** Visible text, e.g. "Say hello". */
  label: string
  /** Any URL: `https://...`, `mailto:...`, or an in-page anchor like `#articles`. */
  href: string
}

/** One item in the header navigation. */
export interface NavItem {
  label: string
  /** Section the link scrolls to. */
  target: SectionId
}

/**
 * Which icon a social link gets. Adding a new kind here makes
 * `components/ui/SocialIcon.tsx` fail to compile until you give it an icon.
 */
export type SocialKind = 'instagram' | 'linkedin' | 'email' | 'github'

/** A social/profile link shown with an icon (About section). */
export interface SocialLink extends Link {
  kind: SocialKind
}

/** A blog post card in the "Latest articles" section. */
export interface Article {
  title: string
  /** One-sentence description shown under the title. */
  summary: string
  url: string
  /** Where it's published; shown as "read on <source> →". */
  source: string
}

/** A card in the "Contributions" section. */
export interface Contribution {
  /** Small uppercase label, e.g. "GitHub". */
  platform: string
  /** Large text with an arrow, e.g. "Rep 21". */
  cta: string
  url: string
}

/** The whole site's content. */
export interface SiteContent {
  site: {
    /** Full name, used in the footer copyright and photo alt text. */
    name: string
    /** The two letters of the "M.I" logo. */
    logo: { left: string; right: string }
  }
  nav: NavItem[]
  hero: {
    /** Text after the dot in the small badge, e.g. "status: shipping". */
    status: string
    /** Name is split so each part sits on its own line on small screens. */
    firstName: string
    lastName: string
    tagline: string
    primaryCta: Link
    secondaryCta: Link
  }
  about: {
    title: string
    /** Path to an image in `public/` (starts with `/`) or a full URL. */
    photo: string
    bio: string
    links: SocialLink[]
  }
  articles: {
    title: string
    items: Article[]
  }
  skills: {
    title: string
    intro: string
    items: string[]
  }
  contributions: {
    title: string
    items: Contribution[]
  }
  contact: {
    title: string
    text: string
    cta: Link
  }
  statusBar: {
    /** Word next to the green dot, e.g. "online". */
    label: string
  }
}
