// Loaded by scripts/utils/consent.js after consent, or by default in an opt-out region.
// Production hosts only, so preview traffic does not land in the reports.
const GA_IDS = ['G-8HTDEY6V7P', 'G-Q8BQNWZ0YL'];
const PRODUCTION_HOSTS = new Set(['aemdev.org', 'www.aemdev.org']);

if (PRODUCTION_HOSTS.has(window.location.hostname)) {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_IDS[0]}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  GA_IDS.forEach((id) => gtag('config', id));
}
