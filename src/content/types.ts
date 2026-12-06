// Shared types for the typed content files in src/content/<lang>/.
// Every visible string of the site lives in those files, copied verbatim from CONTENT.md.

export type PageKey = 'home' | 'services' | 'challenges' | 'experience' | 'labs' | 'about' | 'contact';
export type StageKey = Exclude<PageKey, 'home'>;

export interface Link {
  label: string;
  href: string;
}

export interface Stage {
  key: StageKey;
  number: string; // "01"
  label: string; // "Services"
  tagline: string; // "what I do"
  href: string;
}

export interface NextStageText {
  kicker: string; // "NEXT STAGE · 02"
  title: string; // "Challenges: what I solved"
  href: string;
}

export interface SeoEntry {
  title: string;
  description: string;
}
