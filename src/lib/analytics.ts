/**
 * Cloudflare Web Analytics: cookie-free visitor statistics, no consent banner needed.
 * Stays off until PUBLIC_CF_ANALYTICS_TOKEN is set (site token from the Cloudflare dashboard).
 */
const rawToken = import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN as string | undefined;

/** Site token (32 hex characters), or undefined if analytics is off or the token is invalid. */
export const webAnalyticsToken =
  rawToken && /^[a-f0-9]{32}$/i.test(rawToken.trim()) ? rawToken.trim() : undefined;
