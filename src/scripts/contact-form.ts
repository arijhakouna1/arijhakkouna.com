// Contact form island (Home and /contact).
// - Native constraint validation, errors shown inline under each field (browser's own message).
// - Sent as JSON to Web3Forms with fetch; button disabled while sending; success / error message from CONTENT.md.
// - Both checkboxes are always sent ("yes" / "no"). Honeypot ticked: pretend success, send nothing.
// - "?resume=1" pre-checks "Send me your resume (PDF)".
// Nothing is stored on this site. Messages are rendered with textContent only.
import { formMessages } from '../content/en/site';

const form = document.querySelector<HTMLFormElement>('form[data-contact-form]');

if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required], textarea[required]')];

  form.noValidate = true; // we show the errors inline instead of the browser bubbles

  if (new URLSearchParams(window.location.search).get('resume') === '1') {
    const resume = form.querySelector<HTMLInputElement>('[data-resume-checkbox]');
    if (resume) resume.checked = true;
  }

  const errorFor = (field: HTMLInputElement | HTMLTextAreaElement) =>
    document.getElementById(field.getAttribute('aria-describedby') ?? '');

  const showError = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const valid = field.validity.valid;
    field.setAttribute('aria-invalid', String(!valid));
    const error = errorFor(field);
    if (error) error.textContent = valid ? '' : field.validationMessage;
    return valid;
  };

  // Re-validate as the person fixes a field (only once it has been flagged).
  for (const field of fields) {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') showError(field);
    });
    field.addEventListener('blur', () => {
      if (field.value !== '') showError(field);
    });
  }

  const setStatus = (state: 'success' | 'error' | '', text: string) => {
    status.dataset.state = state;
    status.textContent = text;
  };

  const setBusy = (busy: boolean) => {
    submit.disabled = busy;
    submit.setAttribute('aria-busy', String(busy));
  };

  const payload = () => {
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    return {
      access_key: value('access_key'),
      subject: value('subject'),
      from_name: value('from_name'),
      name: value('name'),
      email: value('email'),
      message: value('message'),
      resume: data.has('resume') ? 'yes' : 'no',
      reference_letter: data.has('reference_letter') ? 'yes' : 'no',
    };
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('', '');

    const invalid = fields.filter((field) => !showError(field));
    if (invalid.length > 0) {
      invalid[0]!.focus();
      return;
    }

    const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
    if (honeypot?.checked) {
      setStatus('success', formMessages.success);
      form.reset();
      return;
    }

    const body = payload();
    if (!body.access_key) {
      setStatus('error', formMessages.error);
      return;
    }

    setBusy(true);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (response.ok && result?.success) {
        form.reset();
        fields.forEach((field) => field.removeAttribute('aria-invalid'));
        setStatus('success', formMessages.success);
      } else {
        setStatus('error', formMessages.error);
      }
    } catch {
      setStatus('error', formMessages.error);
    } finally {
      setBusy(false);
    }
  });
}
