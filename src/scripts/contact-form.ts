/**
 * Progressive enhancement for the contact form:
 * - preselects the subject from `?anfrage=<offer-slug>`
 * - validates with the browser's rules and shows German messages
 * - submits via fetch and shows the result in place
 */

const messages = {
  sending: 'Wird gesendet …',
  success: 'Danke! Deine Anfrage ist bei uns angekommen. Wir melden uns so bald wie möglich.',
  invalid: 'Bitte fülle die markierten Felder aus.',
  tooFast: 'Bitte warte ein paar Sekunden und versuche es dann noch einmal.',
  error: 'Das hat leider nicht geklappt. Bitte versuche es später noch einmal oder ruf uns an.',
} as const;

function preselectSubject(form: HTMLFormElement) {
  const slug = new URLSearchParams(window.location.search).get('anfrage');
  if (!slug) return;
  const select = form.querySelector<HTMLSelectElement>('[data-subject]');
  const option = select?.querySelector<HTMLOptionElement>(
    `option[data-slug="${CSS.escape(slug)}"]`,
  );
  if (select && option) select.value = option.value;
}

function markInvalidFields(form: HTMLFormElement): boolean {
  let firstInvalid: HTMLElement | undefined;
  for (const field of form.querySelectorAll<HTMLInputElement>('input, select, textarea')) {
    const valid = field.checkValidity();
    field.setAttribute('aria-invalid', String(!valid));
    if (!valid && !firstInvalid) firstInvalid = field;
  }
  firstInvalid?.focus();
  return !firstInvalid;
}

async function submit(form: HTMLFormElement, status: HTMLElement, button: HTMLButtonElement) {
  button.disabled = true;
  status.textContent = messages.sending;
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (response.ok) {
      form.reset();
      status.textContent = messages.success;
      return;
    }
    status.textContent = response.status === 429 ? messages.tooFast : messages.error;
  } catch {
    status.textContent = messages.error;
  } finally {
    button.disabled = false;
  }
}

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = form?.querySelector<HTMLElement>('[data-status]');
  const button = form?.querySelector<HTMLButtonElement>('[data-submit]');
  if (!form || !status || !button) return;

  preselectSubject(form);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!markInvalidFields(form)) {
      status.textContent = messages.invalid;
      return;
    }
    void submit(form, status, button);
  });
}
