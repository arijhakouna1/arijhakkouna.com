// Pure terminal logic (no DOM): command in → lines out. Texts come from reference/terminal.json.
import { terminal, TERMINAL_MAX_INPUT } from '../content/en/terminal';

export type LineKind = 'echo' | 'output' | 'error' | 'link';

export interface Line {
  kind: LineKind;
  text: string;
  href?: string;
}

export type RunResult = { clear: true } | { clear: false; lines: Line[] };

/** "Sunday 6 December 2026 at 00:15 · Tunis time" */
export const tunisDate = (now: Date = new Date()): string => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Tunis',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('weekday')} ${get('day')} ${get('month')} ${get('year')} at ${get('hour')}:${get('minute')} · Tunis time`;
};

export const vibeCheck = (random: () => number = Math.random): string => {
  const lines = terminal.vibeLines;
  return `vibe check ✓  ${lines[Math.floor(random() * lines.length)] ?? lines[0]}`;
};

export const normalise = (raw: string): string => raw.slice(0, TERMINAL_MAX_INPUT).trim().toLowerCase();

export const run = (raw: string, deps: { now?: Date; random?: () => number } = {}): RunResult => {
  const typed = raw.slice(0, TERMINAL_MAX_INPUT).trim();
  const cmd = normalise(raw);
  if (cmd === 'clear') return { clear: true };

  const lines: Line[] = [{ kind: 'echo', text: `${terminal.prompt}${typed}` }];
  if (cmd === '') return { clear: false, lines };

  if (cmd === 'date') {
    lines.push({ kind: 'output', text: tunisDate(deps.now) });
  } else if (cmd === 'vibe-check') {
    lines.push({ kind: 'output', text: vibeCheck(deps.random) });
  } else if (Object.hasOwn(terminal.commands, cmd)) {
    lines.push({ kind: 'output', text: terminal.commands[cmd] ?? '' });
  } else {
    lines.push({ kind: 'error', text: terminal.notFound.replace('<cmd>', typed) });
  }

  const link = Object.hasOwn(terminal.afterOutputLinks, cmd) ? terminal.afterOutputLinks[cmd] : undefined;
  if (link) lines.push({ kind: 'link', text: link.text, href: link.href });

  return { clear: false, lines };
};
