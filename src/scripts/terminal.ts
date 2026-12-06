// Terminal island: open/close, chips, input, history. All output is rendered with textContent.
import { run, type Line } from './terminal-logic';
import { lockScroll, unlockScroll } from './scroll-lock';

const dialog = document.querySelector<HTMLDialogElement>('[data-terminal]');

if (dialog) {
  const out = dialog.querySelector<HTMLElement>('[data-terminal-out]')!;
  const screen = dialog.querySelector<HTMLElement>('[data-terminal-screen]')!;
  const form = dialog.querySelector<HTMLFormElement>('[data-terminal-form]')!;
  const input = dialog.querySelector<HTMLInputElement>('[data-terminal-input]')!;
  const openers = () => [...document.querySelectorAll<HTMLElement>('[data-terminal-open]')];

  const history: string[] = [];
  let historyIndex = 0;
  let returnFocus: HTMLElement | null = null;

  const setLabels = (isOpen: boolean) => {
    for (const el of openers()) {
      el.setAttribute('aria-expanded', String(isOpen));
      const label = el.querySelector<HTMLElement>('[data-terminal-label]');
      const text = isOpen ? el.dataset.labelOpen : el.dataset.labelClosed;
      if (label && text) label.textContent = text;
    }
  };

  const open = (trigger: HTMLElement | null) => {
    if (dialog.open) return;
    returnFocus = trigger;
    dialog.showModal();
    lockScroll();
    setLabels(true);
    input.focus();
  };

  const close = () => {
    if (!dialog.open) return;
    dialog.close();
  };

  dialog.addEventListener('close', () => {
    unlockScroll();
    setLabels(false);
    returnFocus?.focus();
  });

  // Click on the backdrop (outside the window box) closes.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.querySelector('[data-terminal-close]')?.addEventListener('click', close);

  const render = (line: Line): HTMLElement => {
    const el = document.createElement(line.kind === 'link' ? 'a' : 'div');
    el.className = `ln ln--${line.kind}`;
    el.textContent = line.text;
    if (line.kind === 'link' && line.href) (el as HTMLAnchorElement).href = line.href;
    return el;
  };

  const execute = (raw: string) => {
    const result = run(raw);
    if (result.clear) {
      out.replaceChildren();
    } else {
      out.append(...result.lines.map(render));
    }
    if (raw.trim()) {
      history.push(raw.trim());
    }
    historyIndex = history.length;
    screen.scrollTop = screen.scrollHeight;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    execute(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] ?? '';
    } else if (event.key === 'ArrowDown' && history.length) {
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] ?? '';
    }
  });

  for (const chip of dialog.querySelectorAll<HTMLButtonElement>('[data-terminal-cmd]')) {
    chip.addEventListener('click', () => {
      execute(chip.dataset.terminalCmd ?? '');
      input.focus({ preventScroll: true });
    });
  }

  // Launchers (desktop tab, mobile button, About button) are hidden until JS is ready.
  for (const el of openers()) {
    el.hidden = false;
    el.addEventListener('click', () => (dialog.open ? close() : open(el)));
  }
}
