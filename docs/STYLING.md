# Styling

The site uses **[Tailwind CSS v4](https://tailwindcss.com/docs)**. Instead of writing CSS files,
you style elements with small utility classes directly in the JSX:

```tsx
<h2 className="mb-12 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
```

reads as: margin-bottom 12 units, Fraunces font, 4xl size, semibold, tight letter spacing, and
5xl size on screens 640px and wider.

Look up any class on [tailwindcss.com/docs](https://tailwindcss.com/docs) (search box, top left).
The [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
editor extension autocompletes class names and shows the CSS behind each one on hover.

## Design tokens (colors and fonts)

All brand values live in one place, the `@theme` block in
[`src/index.css`](../src/index.css). Each variable automatically becomes a set of Tailwind
classes:

| Token                 | Value          | Used for                              | Example classes            |
| --------------------- | -------------- | ------------------------------------- | -------------------------- |
| `--color-ink`         | `#15161a`      | Main text, dark buttons, status bar   | `text-ink`, `bg-ink`       |
| `--color-muted`       | `#6b6f7b`      | Secondary text (taglines, summaries)  | `text-muted`               |
| `--color-line`        | `#e6e6e9`      | Dividers and card borders             | `border-line`              |
| `--color-accent`      | `#3b5bf0`      | Status badge, "read on" links, arrows | `text-accent`, `bg-accent` |
| `--color-accent-soft` | `#6b7cff`      | Blinking cursor, logo dot             | `bg-accent-soft`           |
| `--color-tint`        | `#eef1fd`      | Skills card background                | `bg-tint`                  |
| `--color-tint-line`   | `#dde2f7`      | Skills card and chip borders          | `border-tint-line`         |
| `--color-online`      | `#4ade80`      | Green "online" dot                    | `bg-online`                |
| `--font-display`      | Fraunces       | Name, section headings, card titles   | `font-display`             |
| `--font-sans`         | Inter          | Body text (the default)               | `font-sans`                |
| `--font-mono`         | JetBrains Mono | Buttons, labels, nav, chips           | `font-mono`                |
| `--animate-blink`     | 1.1s           | Hero cursor blink                     | `animate-blink`            |

**To re-brand**, change the hex values here. For example, setting `--color-accent: #e11d48;`
turns every accent element rose red. Opacity modifiers work too: `bg-ink/85` is ink at 85%
opacity.

**To add a token**, add a line such as `--color-warning: #f59e0b;` and use `text-warning` /
`bg-warning` anywhere.

## Fonts

Fonts are loaded from Google Fonts by the `<link>` tag in [`index.html`](../index.html). To
change a font:

1. Pick one on [fonts.google.com](https://fonts.google.com), click "Get embed code", and copy the
   `href` of the stylesheet link.
2. Replace (or add to) the `href` in `index.html`.
3. Update the matching `--font-*` variable in `index.css`.

Only the weights listed in the URL are downloaded (e.g. `wght@400;500;600`). If you use a new
weight class like `font-bold` (700), add `700` to the URL too, or the browser will fake it.

## Responsive design

Tailwind is **mobile-first**: a class without a prefix applies to every screen size, and a
prefixed class applies **from that width up**.

| Prefix | Applies at       | Typical device   |
| ------ | ---------------- | ---------------- |
| (none) | all widths       | phones           |
| `sm:`  | 640px and wider  | large phones     |
| `md:`  | 768px and wider  | tablets          |
| `lg:`  | 1024px and wider | laptops/desktops |

Examples in this codebase:

- `text-6xl sm:text-7xl lg:text-8xl` (Hero name): grows with the screen.
- `hidden md:block` (desktop nav) and `md:hidden` (hamburger): swap at 768px.
- `grid sm:grid-cols-2 lg:grid-cols-3` (Contributions): 1, then 2, then 3 columns.

To preview other sizes, open DevTools (F12) and toggle the device toolbar (Ctrl+Shift+M).

## Shared layout values

- **Content width:** `max-w-5xl` (1024px), centered with `mx-auto`. It's set in `Section.tsx`,
  `Header.tsx`, `Hero.tsx`, and `Footer.tsx`. Change all four together to keep edges aligned.
- **Side padding:** `px-6` on phones and `sm:px-12` from 640px up, used in the same files.
- **Section spacing:** `py-20 sm:py-28` in `Section.tsx`, which applies to every section at once.

## Global CSS

`src/index.css` also has a small `@layer base` block for things that aren't per-element:
smooth scrolling, the sticky-header scroll offset, text selection color, and the
reduced-motion override. Prefer utility classes in components for everything else.

## Class order

`npm run format` runs Prettier with the Tailwind plugin, which sorts classes into a consistent
order. Don't worry about ordering them by hand.
