// Site-wide switches.

/** EN/FR switch: exists in the code, not rendered in V1. */
export const SHOW_LANG_SWITCH = false;

export const DEFAULT_LANG = 'en' as const;
export const LANGS = ['en'] as const; // 'fr' added in a later version
export type Lang = (typeof LANGS)[number];
