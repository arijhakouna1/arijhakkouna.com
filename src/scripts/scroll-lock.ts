// Body scroll lock shared by the dialogs (counts nested locks).
let locks = 0;

export const lockScroll = (): void => {
  locks += 1;
  document.documentElement.classList.add('is-locked');
};

export const unlockScroll = (): void => {
  locks = Math.max(0, locks - 1);
  if (locks === 0) document.documentElement.classList.remove('is-locked');
};
