// Card accent colours cycle in the mockups: blush → pistachio → lavender → nude → blush…
// Returns a utility class (global.css) rather than an inline style, so the CSP can keep style-src 'self'.
const ACCENTS = ['bg-blush', 'bg-pistachio', 'bg-lavender', 'bg-nude'] as const;

export type AccentClass = (typeof ACCENTS)[number];

export const accent = (index: number): AccentClass => ACCENTS[index % ACCENTS.length] ?? ACCENTS[0];
