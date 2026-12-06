// Home quiz: Yes / Not yet toggles (aria-pressed), live score and verdict.
// Client-side only: nothing is sent or stored.
import { home } from '../content/en/home';

const { quiz } = home;
const root = document.querySelector<HTMLElement>('[data-quiz]');

export const verdictFor = (answers: readonly (boolean | null)[]): string => {
  if (answers.some((a) => a === null)) return quiz.verdicts.incomplete;
  const score = answers.filter(Boolean).length;
  if (score === answers.length) return quiz.verdicts.high;
  if (score >= 3) return quiz.verdicts.mid;
  return quiz.verdicts.low;
};

if (root) {
  const scoreEl = root.querySelector<HTMLOutputElement>('[data-quiz-score]')!;
  const verdictEl = root.querySelector<HTMLElement>('[data-quiz-verdict]')!;
  const answers: (boolean | null)[] = quiz.questions.map(() => null);

  const update = () => {
    scoreEl.textContent = `${answers.filter(Boolean).length}${quiz.scoreSuffix}`;
    verdictEl.textContent = verdictFor(answers);
  };

  root.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-answer]');
    if (!button) return;
    const q = Number(button.dataset.q);
    const yes = button.dataset.answer === 'yes';
    const alreadyPressed = button.getAttribute('aria-pressed') === 'true';
    // Pressing the selected answer again clears it.
    answers[q] = alreadyPressed ? null : yes;
    root.querySelectorAll<HTMLButtonElement>(`button[data-q="${q}"]`).forEach((b) => {
      const pressed = answers[q] !== null && (b.dataset.answer === 'yes') === answers[q];
      b.setAttribute('aria-pressed', String(pressed));
    });
    update();
  });
}
