import ENV from './utils/env.js';

async function loadSidekick() {
  const getSk = () => document.querySelector('aem-sidekick');

  const sk = getSk() || await new Promise((resolve) => {
    document.addEventListener('sidekick-ready', () => resolve(getSk()));
  });
  if (sk) import('../tools/sidekick/sidekick.js').then((mod) => mod.default(sk));
}

(function loadLazy() {
  import('./utils/lazyhash.js');
  import('./utils/favicon.js');
  import('./utils/image-lightbox.js');
  import('./utils/footer.js').then(({ default: footer }) => footer());
  // Cookieless pageviews. Runs on production regardless of the cookie choice.
  import('./utils/cf-analytics.js').then(({ default: cfAnalytics }) => cfAnalytics());
  // GA4 follows the geo consent mode. Clarity stays opt-in.
  import('./utils/consent.js').then(({ default: initConsent }) => initConsent());

  // Author facing tools
  if (ENV !== 'prod') {
    import('../tools/scheduler/scheduler.js');
    loadSidekick();
  }
}());
