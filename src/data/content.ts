/**
 * ALL text and links on the site live here.
 *
 * To update the site you should almost never need to touch a component:
 * edit the values below, save, and the page updates.
 * See docs/EDITING-CONTENT.md for step-by-step recipes.
 */
import type { SiteContent } from '../types/content'

const EMAIL = 'miskatshowmik@gmail.com'

export const content: SiteContent = {
  site: {
    name: 'Miskat Showmik',
    logo: { left: 'M', right: 'I' },
  },

  nav: [
    { label: 'About', target: 'about' },
    { label: 'Articles', target: 'articles' },
    { label: 'Skills', target: 'skills' },
    { label: 'Contributions', target: 'contributions' },
    { label: 'Contact', target: 'contact' },
  ],

  hero: {
    status: 'status: shipping',
    firstName: 'Miskat',
    lastName: 'Showmik',
    tagline:
      'Software engineer building mobile & web things — Flutter on the front, Python and Go underneath, occasionally wrangling an AI agent into behaving.',
    primaryCta: { label: 'Say hello', href: `mailto:${EMAIL}` },
    secondaryCta: { label: 'Read the articles', href: '#articles' },
  },

  about: {
    title: 'About me',
    photo: '/profile.jpg',
    bio: "I'm a software engineer who loves building things that look more modern than my last portfolio — but here we are again, nostalgia wins. I write code, break code, fix code, and every so often I actually ship it.",
    links: [
      { kind: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/m.i_showmik/' },
      {
        kind: 'linkedin',
        label: 'LinkedIn',
        href: 'https://bd.linkedin.com/in/miskat-ul-islam-84922a161',
      },
      { kind: 'email', label: EMAIL, href: `mailto:${EMAIL}` },
    ],
  },

  articles: {
    title: 'Latest articles',
    items: [
      {
        title: 'Django REST API × Flutter',
        summary: 'Building an API with Django REST Framework and hooking it up to a Flutter app.',
        url: 'https://dev.to/miskat/django-rest-api-x-flutter-3346',
        source: 'dev.to',
      },
      {
        title: "The 'else' keyword in a 'for' loop",
        summary: 'The lesser-known else clause on Python for-loops, and when it actually runs.',
        url: 'https://dev.to/miskat/the-else-keyword-in-for-loop-3e04',
        source: 'dev.to',
      },
    ],
  },

  skills: {
    title: 'Skills',
    intro:
      'Mobile and web development with a focus on efficient, scalable, user-friendly apps — plus a habit of contributing back to the open-source packages I lean on.',
    items: [
      'Python',
      'Flutter',
      'Firebase',
      'OpenAI Agent SDK',
      'AI Chatbots',
      'Go',
      'SQL',
      'Debugging nightmares',
      'Fixing merge conflicts',
    ],
  },

  contributions: {
    title: 'Contributions',
    items: [
      { platform: 'GitHub', cta: 'Check it', url: 'https://github.com/Miskat-UL' },
      {
        platform: 'Stack Overflow',
        cta: 'Rep 21',
        url: 'https://stackoverflow.com/users/15202290/miskat',
      },
      {
        platform: 'OpenAI Community',
        cta: 'Visit',
        url: 'https://community.openai.com/u/miskat_showmik',
      },
    ],
  },

  contact: {
    title: 'Get in touch',
    text: "Wanna talk philosophy, tech, or a project idea you can't stop thinking about? Feel free to reach out.",
    cta: { label: 'Send an email', href: `mailto:${EMAIL}` },
  },

  statusBar: {
    label: 'online',
  },
}
