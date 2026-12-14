// Global texts. Source: CONTENT.md › Global. Verbatim.
import type { Link, NextStageText, Stage, StageKey } from '../types';

export const site = {
  name: 'Arij Hakkouna',
  brand: 'AH Services',
  brandMark: 'AH',
  brandWord: 'SERVICES',
  role: 'DevOps Engineer',
  location: 'Tunis, Tunisia',
  city: 'Tunis',
  countryCode: 'TN',
  url: 'https://arijhakkouna.com',
  email: 'hakkounaarij@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arij-hakkouna-75455b1bb',
  github: 'https://github.com/arijhakouna1',
  photoAlt: 'Arij Hakkouna, DevOps Engineer',
  // Social card (public/og.png, made by scripts/generate-brand-assets.mjs): alt text = what the image says.
  ogImage: { path: '/og.png', width: 1200, height: 630, alt: 'Arij Hakkouna · DevOps Engineer · Tunis · Pink outside, Production inside' },
} as const;

export const ui = {
  skipLink: 'Skip to content',
  backToTop: '↑ Back to top',
  readMore: 'Read more →',
  langSwitch: 'EN · FR',
} as const;

// Screen-reader-only labels (not visible). Not in CONTENT.md: proposed in Phase 1, to be confirmed by Arij.
export const a11y = {
  mainNav: 'Main',
  stages: 'Site stages',
  footerLinks: 'Contact links',
  close: 'Close', // from the mockups (story window ✕)
} as const;

export const announcement = {
  highlight: '✦ available now',
  // desktop: "✦ available now · full-time, freelance or per project · let's talk →"
  middle: 'full-time, freelance or per project',
  cta: { label: "let's talk →", href: '/contact' } satisfies Link,
} as const;

export const slogan = {
  pink: 'Pink outside,',
  green: 'Production inside',
} as const;

export const footer = {
  copyright: '© 2026 Arij Hakkouna · AH Services · Tunis',
  status: 'all systems calm · in production since 2023',
  links: [
    { label: 'Email', href: 'mailto:hakkounaarij@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arij-hakkouna-75455b1bb' },
    { label: 'GitHub', href: 'https://github.com/arijhakouna1' },
  ] satisfies Link[],
} as const;

export const nav = {
  // Desktop order: Services · Challenges · Experience · Labs · About · [EN · FR hidden] · "Let's talk"
  items: [
    { key: 'services', label: 'Services', href: '/services' },
    { key: 'challenges', label: 'Challenges', href: '/challenges' },
    { key: 'experience', label: 'Experience', href: '/experience' },
    { key: 'labs', label: 'Labs', href: '/labs' },
    { key: 'about', label: 'About', href: '/about' },
  ] as { key: StageKey; label: string; href: string }[],
  // Mobile second row adds the Contact page pill before the "Let's talk" pill.
  contact: { key: 'contact' as StageKey, label: 'Contact', href: '/contact' },
  cta: { label: "Let's talk", href: '/contact' } satisfies Link,
  home: { href: '/' },
} as const;

export const stages: Stage[] = [
  { key: 'services', number: '01', label: 'Services', tagline: 'what I do', href: '/services' },
  { key: 'challenges', number: '02', label: 'Challenges', tagline: 'what I solved', href: '/challenges' },
  { key: 'experience', number: '03', label: 'Experience', tagline: 'what I did', href: '/experience' },
  { key: 'labs', number: '04', label: 'Labs', tagline: 'what I build', href: '/labs' },
  { key: 'about', number: '05', label: 'About', tagline: 'who am I', href: '/about' },
  { key: 'contact', number: '06', label: 'Contact', tagline: "let's talk", href: '/contact' },
];

export const stageBar = {
  // Mobile label, e.g. "STEP 04 / 06 · LABS" (rendered uppercase by CSS).
  stepWord: 'step',
  total: '06',
} as const;

export const nextStage: Partial<Record<StageKey, NextStageText>> = {
  services: { kicker: 'NEXT STAGE · 02', title: 'Challenges: what I solved', href: '/challenges' },
  challenges: { kicker: 'NEXT STAGE · 03', title: 'Experience: what I did', href: '/experience' },
  experience: { kicker: 'NEXT STAGE · 04', title: 'Labs: what I build', href: '/labs' },
  labs: { kicker: 'NEXT STAGE · 05', title: 'About: who am I', href: '/about' },
  about: { kicker: 'NEXT STAGE · 06', title: "Contact: let's talk", href: '/contact' },
};

export const notFound = {
  title: 'Page not found · Arij Hakkouna',
  text: 'This page failed the pipeline. Rolling back to home…',
  button: { label: 'Back to home', href: '/' } satisfies Link,
} as const;

export const formMessages = {
  success: "✓ Deployed! I'll reply within 48 hours.",
  error: 'Something went wrong. Please email me directly at hakkounaarij@gmail.com.',
} as const;
