// Card accent colours cycle in the mockups: blush → pistachio → lavender → nude → blush…
const ACCENTS = ['var(--blush)', 'var(--pistachio)', 'var(--lavender)', 'var(--nude)'] as const;

export const accent = (index: number): string => ACCENTS[index % ACCENTS.length] ?? ACCENTS[0];
