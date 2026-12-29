/*
 * Cookieless Cloudflare Web Analytics. No cookies or local storage, so it
 * runs on the production host regardless of the cookie choice and gives a
 * baseline when Google Analytics is waiting on consent.
 */
const PRODUCTION_HOSTNAMES = new Set(['aemdev.org', 'www.aemdev.org']);
const CF_BEACON_TOKEN = '52bd530d66234d3b9b5385bbcc581f7a';
const BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';

export default function initCloudflareAnalytics(
  token = CF_BEACON_TOKEN,
  hostname = window.location.hostname,
) {
  if (!token || !PRODUCTION_HOSTNAMES.has(hostname)) return false;
  if (document.querySelector(`script[src="${BEACON_SRC}"]`)) return false;

  const script = document.createElement('script');
  script.type = 'module';
  script.src = BEACON_SRC;
  script.dataset.cfBeacon = JSON.stringify({ token });
  document.head.append(script);
  return true;
}
