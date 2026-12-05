/**
 * Google Analytics 4. Everything (banner, settings link, tracking) stays off
 * until PUBLIC_GA_ID is set. The tracking script only loads after consent
 * (Consent Mode "basic"): no request to Google before the visitor agrees.
 */
const rawId = import.meta.env.PUBLIC_GA_ID as string | undefined;

/** GA4 measurement ID, e.g. G-ABC123XYZ, or undefined if analytics is off or the ID is invalid. */
export const gaMeasurementId = rawId && /^G-[A-Z0-9]+$/.test(rawId) ? rawId : undefined;

export const analyticsEnabled = Boolean(gaMeasurementId);
