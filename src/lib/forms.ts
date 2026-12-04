/**
 * Contact form backend: Forminit (data stored in the EU, Ireland).
 * Docs: https://forminit.com/docs/submit-form-api/
 *
 * The form ID is public by design (it is part of the form's action URL).
 * Set PUBLIC_FORMINIT_FORM_ID in .env locally and as a build variable on Cloudflare.
 */
export const formOrigin = 'https://forminit.com';

const formId = import.meta.env.PUBLIC_FORMINIT_FORM_ID as string | undefined;

/** Submission URL, or undefined while the form service is not set up yet. */
export const contactFormAction = formId
  ? `${formOrigin}/f/${encodeURIComponent(formId)}`
  : undefined;

/** Hidden spam trap. Forminit's default honeypot field name. */
export const honeypotField = '_gotcha';
