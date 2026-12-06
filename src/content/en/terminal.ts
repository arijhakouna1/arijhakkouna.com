// Terminal texts and commands. Source of truth: reference/terminal.json (validated by Arij).
import spec from '../../../reference/terminal.json';

export interface TerminalSpec {
  windowTitle: string;
  prompt: string;
  welcome: string[];
  tabLabels: { closed: string; open: string };
  chipsLabel: string;
  inputPlaceholder: string;
  chips: string[];
  commands: Record<string, string>;
  vibeLines: string[];
  afterOutputLinks: Record<string, { text: string; href: string }>;
  notFound: string;
}

export const terminal: TerminalSpec = spec;

// Accessible names. "Arij's terminal" comes from Arij's Phase 3 prompt; the others from the mockups.
export const terminalA11y = {
  dialog: "Arij's terminal",
  close: 'Close terminal',
  open: "Open Arij's terminal",
  input: 'Terminal command',
} as const;

/** Input is capped at this many characters. */
export const TERMINAL_MAX_INPUT = 200;
