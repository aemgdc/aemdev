/*
 * Geo consent mode without an Adobe Managed CDN.
 *
 * Neither aemdev.org nor this helper can ask Fastly for a country on the
 * page response, so the lookup is Cloudflare's public trace. It returns a
 * country only, not a region, so Canada stays opt-in: Quebec cannot be
 * told apart from the rest of Canada. Unknown, failed, timed-out, GPC,
 * and bot lookups fail closed to opt-in.
 */

const TRACE_URL = 'https://www.cloudflare.com/cdn-cgi/trace';
const TRACE_TIMEOUT_MS = 1500;
const BOT_UA = /bot|crawl|spider|slurp|teoma/i;

/** EU / EEA / UK / Switzerland, plus Canada until a region signal exists. */
export const OPT_IN_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH', 'CA',
]);

export function countryFromTrace(text) {
  const match = /^loc=([A-Z]{2})$/m.exec(text || '');
  return match ? match[1] : null;
}

export function modeForCountry(country) {
  if (!country || OPT_IN_COUNTRIES.has(country)) return 'opt-in';
  return 'opt-out';
}

export function isBot(nav = globalThis.navigator) {
  return Boolean(nav?.webdriver || (nav?.userAgent && BOT_UA.test(nav.userAgent)));
}

/**
 * @returns {Promise<'opt-in'|'opt-out'>}
 */
export async function detectConsentMode(
  fetchImpl = globalThis.fetch?.bind(globalThis),
  nav = globalThis.navigator,
) {
  if (nav?.globalPrivacyControl === true || isBot(nav) || !fetchImpl) return 'opt-in';

  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => controller.abort(), TRACE_TIMEOUT_MS)
    : null;
  try {
    const resp = await fetchImpl(TRACE_URL, {
      method: 'GET',
      cache: 'no-store',
      ...(controller ? { signal: controller.signal } : {}),
    });
    if (!resp?.ok) return 'opt-in';
    return modeForCountry(countryFromTrace(await resp.text()));
  } catch {
    return 'opt-in';
  } finally {
    if (timer) clearTimeout(timer);
  }
}
