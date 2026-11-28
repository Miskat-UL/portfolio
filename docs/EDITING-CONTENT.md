# Editing content

Almost everything you'll want to change is in **[`src/data/content.ts`](../src/data/content.ts)**.
Keep `npm run dev` running while you edit: the browser updates as soon as you save.

If you make a mistake (missing comma, misspelled field), your editor underlines it in red and the
dev server shows the error in the browser. Fix it and save again.

> Strings are wrapped in quotes. If the text contains an apostrophe (`I'm`), wrap it in double
> quotes (`"I'm here"`) or backticks, not single quotes.

---

## Add a new article

Add an object to the **top** of `articles.items` (the newest article goes first):

```ts
articles: {
  title: 'Latest articles',
  items: [
    {
      title: 'My new post',
      summary: 'One sentence about what it covers.',
      url: 'https://dev.to/miskat/my-new-post-1234',
      source: 'dev.to', // shown as "read on dev.to →"
    },
    // ...existing articles
  ],
},
```

To remove an article, delete its `{ ... },` block.

## Add or remove a skill

Edit the `skills.items` list. Order here is display order:

```ts
items: ['Python', 'Flutter', 'Rust', /* ... */],
```

## Change a social link, or add a new one

Social links live in `about.links`. Each has a `kind` (chooses the icon), a `label`, and an
`href`:

```ts
{ kind: 'github', label: 'GitHub', href: 'https://github.com/Miskat-UL' },
```

The available `kind`s are `instagram`, `linkedin`, `email`, and `github`. To add a **new kind**
(say, `twitter`):

1. In [`src/types/content.ts`](../src/types/content.ts), add it to the union:
   `export type SocialKind = 'instagram' | 'linkedin' | 'email' | 'github' | 'twitter'`
2. Save. The build now fails in [`src/components/ui/SocialIcon.tsx`](../src/components/ui/SocialIcon.tsx)
   because `twitter` has no icon yet. That's intentional.
3. Add a case there using any icon from [lucide.dev/icons](https://lucide.dev/icons)
   (for example `AtSign`), importing it at the top of the file:
   ```tsx
   case 'twitter':
     return <AtSign aria-hidden {...props} />
   ```
4. Use it in `content.ts`: `{ kind: 'twitter', label: 'Twitter', href: 'https://x.com/...' }`.

## Change the email address

Edit `EMAIL` near the top of `content.ts`. It's used by the "Say hello" and "Send an email"
buttons and the email link in About, so one change updates all three.

## Update a contribution card

`contributions.items` holds the three cards. `platform` is the small uppercase label, `cta` is the
big text. For example, when your Stack Overflow reputation goes up:

```ts
{ platform: 'Stack Overflow', cta: 'Rep 150', url: 'https://stackoverflow.com/users/15202290/miskat' },
```

## Change the profile photo

1. Save your new photo as **`public/profile.jpg`**, replacing the old one. A square image of at
   least 400×400 works best. Non-square images are cropped to fill the square.
2. Refresh the browser. If it still shows the old photo, hard-refresh (Ctrl+F5).

To use a different file name or format (e.g. `me.webp`), put it in `public/` and update
`about.photo` in `content.ts` to `'/me.webp'`. If the image can't be loaded, the site shows your
initials instead of a broken image.

## Change hero text, headings, or the status badge

Every heading and paragraph has a matching field: `hero.status`, `hero.tagline`, `about.title`,
`skills.intro`, `contact.text`, and so on. Change the string, save.

## Change header navigation

`nav` lists the header links. Each `target` must be one of the section ids (`about`, `articles`,
`skills`, `contributions`, `contact`). TypeScript rejects anything else, which prevents broken
anchor links.

## Reorder or hide a section

Open [`src/App.tsx`](../src/App.tsx). Sections render in the order they appear inside `<main>`.
Move a line to reorder it, or delete it to hide the section. If you hide one, also remove its
entry from `nav` in `content.ts`.

## Add a completely new section

Example: a "Projects" section.

1. **Type it.** In `src/types/content.ts`, add `'projects'` to `SectionId`, define the shape, and
   add it to `SiteContent`:
   ```ts
   export interface Project { name: string; description: string; url: string }
   // inside SiteContent:
   projects: { title: string; items: Project[] }
   ```
2. **Fill it.** In `content.ts`, add the `projects: { title: 'Projects', items: [...] }` block.
   TypeScript reports an error until you do.
3. **Build it.** Create `src/sections/Projects.tsx`. Copying `Articles.tsx` is the quickest start:
   ```tsx
   import { Section } from '../components/ui/Section'
   import { content } from '../data/content'

   /** Project cards. */
   export function Projects() {
     const { projects } = content
     return (
       <Section id="projects" title={projects.title}>
         <ul className="grid gap-12 md:grid-cols-2">
           {projects.items.map((p) => (
             <li key={p.url}>
               <a href={p.url} target="_blank" rel="noopener noreferrer">
                 <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                 <p className="mt-4 text-lg text-muted">{p.description}</p>
               </a>
             </li>
           ))}
         </ul>
       </Section>
     )
   }
   ```
4. **Place it.** Import it in `App.tsx` and add `<Projects />` where you want it inside `<main>`.
5. **Link it.** Add `{ label: 'Projects', target: 'projects' }` to `nav`.

## Change the page title or social preview

The browser tab title, the Google description, and the text shown when the link is shared
(`og:` tags) are in [`index.html`](../index.html). `og:image` points to the profile photo, so
updating the photo updates the preview image too.
