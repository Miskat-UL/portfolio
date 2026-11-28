# Architecture

## The big picture

The site is one HTML page. React builds that page out of **components**: functions that return
HTML-like markup (JSX). Content is kept separate from layout:

- **What** is shown (text, URLs) lives in `src/data/content.ts`.
- **How** it's shown (markup, styling) lives in the components.

```mermaid
flowchart TD
  indexHtml["index.html"] --> mainTsx["src/main.tsx"]
  mainTsx --> App["src/App.tsx"]
  contentTs["src/data/content.ts"] -.->|imported by| Sections
  App --> Header
  App --> Sections
  App --> Footer
  App --> StatusBar
  subgraph Sections [src/sections]
    Hero
    About
    Articles
    Skills
    Contributions
    Contact
  end
  Sections --> UI["components/ui: Section, Button, SocialIcon"]
  StatusBar --> useClock["hooks/useClock"]
```

### How the page boots

1. The browser loads `index.html`, which has an empty `<div id="root">` and a script tag for
   `src/main.tsx`.
2. `main.tsx` imports the global CSS (`index.css`) and renders `<App />` into that div.
3. `App.tsx` renders the header, every section in order, the footer, and the status bar.
4. Each section imports `content` from `src/data/content.ts` and renders its part.

In development Vite serves these files directly and reloads the browser when you save. `npm run
build` bundles everything into a few static files in `dist/`, so there's no server code and it can
be hosted anywhere.

## Folder responsibilities

| Folder                   | Contains                                                       | Rule of thumb                                    |
| ------------------------ | -------------------------------------------------------------- | ------------------------------------------------ |
| `src/data/`              | `content.ts`, the site's text                                  | Edit freely; no JSX here                         |
| `src/types/`             | TypeScript types for the content                               | Change when you add a new kind of content        |
| `src/sections/`          | One component per page section                                 | Reads from `content`, uses `ui/` pieces          |
| `src/components/layout/` | Header, Footer, StatusBar                                      | Things that appear once and frame the page       |
| `src/components/ui/`     | Reusable building blocks (Section wrapper, Button, SocialIcon) | No hard-coded text; everything comes in as props |
| `src/hooks/`             | Reusable React logic without markup (`useClock`)               | Name starts with `use`                           |
| `public/`                | Static files copied as-is (`/profile.jpg`, `/favicon.svg`)     | Reference with a leading `/`                     |

## Component reference

| Component       | File                              | What it does                                                                                    |
| --------------- | --------------------------------- | ----------------------------------------------------------------------------------------------- |
| `Header`        | `components/layout/Header.tsx`    | Sticky top bar. Inline nav on desktop, hamburger dropdown below 768px (`md`). Escape closes it. |
| `StatusBar`     | `components/layout/StatusBar.tsx` | Fixed dark bar at the bottom showing "online" and a ticking clock.                              |
| `Footer`        | `components/layout/Footer.tsx`    | Copyright line. The year is computed automatically.                                             |
| `Section`       | `components/ui/Section.tsx`       | Wrapper giving every section the same width, padding, divider, and heading.                     |
| `Button`        | `components/ui/Button.tsx`        | Link styled as a button. `primary` (filled) or `outline`, optional arrow.                       |
| `SocialIcon`    | `components/ui/SocialIcon.tsx`    | Maps a link `kind` (`instagram`, `linkedin`, ...) to an icon.                                   |
| `Hero`          | `sections/Hero.tsx`               | Status badge, name with blinking cursor, tagline, two buttons.                                  |
| `About`         | `sections/About.tsx`              | Photo (falls back to initials if missing), bio, social links.                                   |
| `Articles`      | `sections/Articles.tsx`           | Article cards; the whole card is a link.                                                        |
| `Skills`        | `sections/Skills.tsx`             | Tinted card with intro text and skill chips.                                                    |
| `Contributions` | `sections/Contributions.tsx`      | Bordered link cards for GitHub, Stack Overflow, etc.                                            |
| `Contact`       | `sections/Contact.tsx`            | Closing text and "Send an email" button.                                                        |

## React concepts used here (short primer)

**Components are functions that return JSX.** JSX looks like HTML, with two differences you'll
see constantly: `class` is written `className`, and `{...}` inserts a JavaScript value.

```tsx
export function Contact() {
  const { contact } = content // pull the "contact" part out of content.ts
  return <h2>{contact.title}</h2> // renders <h2>Get in touch</h2>
}
```

**Lists use `.map()`.** Every repeated item (articles, skills, cards) is rendered by looping over
an array from `content.ts`. Each item needs a unique `key` so React can track it:

```tsx
{
  skills.items.map((skill) => <li key={skill}>{skill}</li>)
}
```

**Props pass data into a component**, like function arguments. `<Button link={...} arrow />` hands
`Button` a `link` object and `arrow = true`.

**State (`useState`) is data that changes and causes a re-render.** The header's `menuOpen` and
the photo's `failed` flag are state. Calling the setter (`setMenuOpen(true)`) redraws the
component.

**Effects (`useEffect`) run code after render**, for things outside React such as timers and
keyboard listeners. `useClock` starts a 1-second timer, and the cleanup function it returns stops
the timer when the component goes away.

**TypeScript types** in `src/types/content.ts` describe what `content.ts` must contain. If you
misspell a field or forget one, `npm run dev` / your editor shows a red error before anything
breaks in the browser.

## Design decisions

- **No router.** It's one page; navigation uses `#section-id` anchors with smooth scrolling.
  `scroll-padding-top` in `index.css` keeps headings from hiding under the sticky header.
- **Real links.** The Flutter version drew everything on a canvas, so search engines and screen
  readers couldn't see the text. Every link here is a real `<a>`, and external ones open in a new
  tab with `rel="noopener noreferrer"`.
- **Exhaustive icon switch.** `SocialIcon` ends with a `never` check. If you add a new
  `SocialKind` in `types/content.ts`, the build fails until you choose an icon for it, so you
  can't ship a link with a missing icon by accident.
- **Reduced motion.** If the visitor's OS asks for reduced motion, the blinking cursor, hover
  slides, and smooth scrolling are turned off (`index.css`).
