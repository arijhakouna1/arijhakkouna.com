// Story dialog island.
// - Click on a card / "→ story" link opens the dialog instead of navigating, and pushes /challenges/<slug>.
// - Close (✕, Esc, backdrop) goes back in history, which restores the previous URL. Browser Back closes too.
// - Focus returns to the triggering element. Body scroll is locked while open.
import { lockScroll, unlockScroll } from './scroll-lock';

const dialog = document.querySelector<HTMLDialogElement>('[data-story-dialog]');

if (dialog) {
  const slot = dialog.querySelector<HTMLElement>('[data-story-slot]')!;
  const templates = new Map(
    [...document.querySelectorAll<HTMLTemplateElement>('template[data-story-template]')].map((t) => [
      t.dataset.storyTemplate!,
      t,
    ]),
  );
  const order = [...templates.keys()];
  const baseTitle = document.title;

  let current: string | null = null;
  let trigger: HTMLElement | null = null;
  let pushed = false;

  const render = (slug: string) => {
    const template = templates.get(slug);
    if (!template) return false;
    slot.replaceChildren(template.content.cloneNode(true));
    const heading = slot.querySelector('h2');
    heading?.setAttribute('id', 'story-dialog-title');
    current = slug;
    document.title = `${template.dataset.title ?? ''} · Arij Hakkouna`;
    dialog.scrollTop = 0;
    return true;
  };

  const show = (slug: string, from: HTMLElement | null) => {
    if (!render(slug)) return false;
    trigger = from;
    if (!dialog.open) {
      dialog.showModal();
      lockScroll();
    }
    // Focus the dialog content start (the close button is first in the tab order).
    slot.querySelector<HTMLElement>('[data-dialog-close]')?.focus();
    return true;
  };

  /** Close the dialog UI only (history is handled by the caller). */
  const hide = () => {
    if (!dialog.open) return;
    dialog.close();
  };

  dialog.addEventListener('close', () => {
    unlockScroll();
    slot.replaceChildren();
    current = null;
    document.title = baseTitle;
    trigger?.focus();
    trigger = null;
  });

  /** User asked to close: undo our history entry, popstate will hide the dialog. */
  const requestClose = () => {
    if (pushed) {
      history.back();
    } else {
      hide();
    }
  };

  // Esc: route through history so the URL is restored.
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    requestClose();
  });

  dialog.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog) {
      requestClose(); // backdrop
      return;
    }
    if (target.closest('[data-dialog-close]')) {
      requestClose();
      return;
    }
    const step = target.closest<HTMLElement>('[data-story-step]');
    if (step && current) {
      const delta = Number(step.dataset.storyStep);
      const index = order.indexOf(current);
      const next = order[(index + delta + order.length) % order.length]!;
      render(next);
      history.replaceState({ story: next }, '', `/challenges/${next}`);
      slot.querySelector<HTMLElement>(delta > 0 ? '[data-story-step="1"]' : '[data-story-step="-1"]')?.focus();
    }
  });

  window.addEventListener('popstate', (event) => {
    const state = event.state as { story?: string } | null;
    if (state?.story && templates.has(state.story)) {
      // Forward navigation back into a story.
      pushed = true;
      show(state.story, trigger);
    } else {
      pushed = false;
      hide();
    }
  });

  // Intercept clicks on story links (plain left click only; new-tab clicks keep working).
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[data-story]');
    if (!link || dialog.contains(link)) return;
    const slug = link.dataset.story!;
    if (!templates.has(slug)) return;
    event.preventDefault();
    if (show(slug, link)) {
      history.pushState({ story: slug }, '', `/challenges/${slug}`);
      pushed = true;
    }
  });
}
