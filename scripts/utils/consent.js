import { getConfig, loadStyle } from '../ak.js';
import { CONSENT_COPY, copyFor } from './consent-copy.js';
import { detectConsentMode } from './consent-region.js';

const SETTINGS_ID = 'cookie-settings';
const COOKIE_NAME = 'aemdev_cc';
const REVISION = 2;

const GA_COOKIES = [
  { name: /^_ga/ },
  { name: /^_gid/ },
  { name: /^_gat/ },
  { name: /^_gcl_/ },
];
const CLARITY_COOKIES = [
  { name: '_clck' },
  { name: '_clsk' },
  { name: 'CLID' },
  { name: 'MUID' },
  { name: 'SM' },
  { name: 'MR' },
  { name: 'ANONCHK' },
];

let started = false;
let gaLoaded = false;
let clarityLoaded = false;
let consentLib;
let optOutDefault = false;

function loadGa() {
  if (gaLoaded) return;
  gaLoaded = true;
  import('./analytics.js');
}

function loadClarity() {
  if (clarityLoaded) return;
  clarityLoaded = true;
  import('./clarity.js');
}

/**
 * A stored choice wins over the geo default, including a revision-1 cookie
 * from before Clarity was split out of the analytics category.
 */
export function getStoredConsent(cookieString = document.cookie) {
  const entry = cookieString.split('; ').find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!entry) return null;
  try {
    const value = JSON.parse(decodeURIComponent(entry.slice(COOKIE_NAME.length + 1)));
    if (!Array.isArray(value?.categories)) return null;
    if (value.revision !== 1 && value.revision !== REVISION) return null;
    if (value.expirationTime && value.expirationTime < Date.now()) return null;
    return value;
  } catch {
    return null;
  }
}

function applyStored(stored) {
  if (!stored) return;
  if (stored.categories.includes('analytics')) loadGa();
  const clarityAllowed = stored.categories.includes('replay')
    || (stored.revision === 1 && stored.categories.includes('analytics'));
  if (clarityAllowed) loadClarity();
}

function modalOpen() {
  const root = document.documentElement;
  return root.classList.contains('show--consent')
    || root.classList.contains('show--preferences');
}

function syncSettingsButton() {
  const btn = document.getElementById(SETTINGS_ID);
  if (!btn) return;
  const decided = optOutDefault || Boolean(getStoredConsent());
  btn.hidden = modalOpen() || !decided;
}

function mountSettingsButton(label) {
  let btn = document.getElementById(SETTINGS_ID);
  if (!btn) {
    btn = document.createElement('button');
    btn.id = SETTINGS_ID;
    btn.type = 'button';
    btn.className = 'cookie-settings';
    btn.addEventListener('click', () => {
      btn.dispatchEvent(new CustomEvent('cookie-preferences', { bubbles: true }));
    });
    document.body.append(btn);
  }
  btn.textContent = label;
  syncSettingsButton();
}

function translation(copy) {
  return {
    consentModal: {
      title: copy.title,
      description: copy.description,
      acceptAllBtn: copy.accept,
      acceptNecessaryBtn: copy.reject,
      showPreferencesBtn: copy.preferences,
    },
    preferencesModal: {
      title: copy.preferencesTitle,
      acceptAllBtn: copy.accept,
      acceptNecessaryBtn: copy.reject,
      savePreferencesBtn: copy.save,
      closeIconLabel: copy.close,
      sections: [
        { title: copy.choiceTitle, description: copy.choice },
        {
          title: copy.necessaryTitle,
          description: copy.necessary,
          linkedCategory: 'necessary',
        },
        {
          title: copy.analyticsTitle,
          description: copy.analytics,
          linkedCategory: 'analytics',
        },
        {
          title: copy.replayTitle,
          description: copy.replay,
          linkedCategory: 'replay',
        },
      ],
    },
  };
}

function configFor(lang, mode) {
  const translations = {};
  Object.entries(CONSENT_COPY).forEach(([code, copy]) => {
    translations[code] = translation(copy);
  });
  const optOut = mode === 'opt-out';

  return {
    mode: optOut ? 'opt-out' : 'opt-in',
    autoShow: !optOut,
    revision: REVISION,
    hideFromBots: true,
    respectGpc: true,
    cookie: {
      name: COOKIE_NAME,
      expiresAfterDays: 182,
      path: '/',
      sameSite: 'Lax',
      secure: window.location.protocol === 'https:',
    },
    guiOptions: {
      consentModal: {
        layout: 'bar',
        position: 'bottom',
        equalWeightButtons: true,
      },
      preferencesModal: {
        layout: 'box',
        equalWeightButtons: true,
      },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        enabled: optOut,
        autoClear: { cookies: GA_COOKIES },
      },
      replay: {
        enabled: false,
        autoClear: { cookies: CLARITY_COOKIES },
      },
    },
    onConsent: ({ cookie }) => {
      applyStored({ categories: cookie.categories, revision: REVISION });
      syncSettingsButton();
    },
    onChange: ({ cookie }) => {
      if (cookie.categories.includes('analytics')) loadGa();
      if (cookie.categories.includes('replay')) loadClarity();
      syncSettingsButton();
    },
    onModalShow: () => syncSettingsButton(),
    onModalHide: () => syncSettingsButton(),
    language: {
      default: lang,
      translations,
    },
  };
}

async function loadConsentLib(mode) {
  if (!consentLib) {
    const { codeBase } = getConfig();
    consentLib = Promise.all([
      import('../../deps/cookieconsent/cookieconsent.js'),
      loadStyle(`${codeBase}/deps/cookieconsent/cookieconsent.css`),
      loadStyle(`${codeBase}/styles/cookie-consent.css`),
    ]).then(async ([cc]) => {
      const { lang } = copyFor(window.location.pathname);
      await cc.run(configFor(lang, mode));
      return cc;
    });
  }
  return consentLib;
}

export async function showCookiePreferences() {
  const mode = optOutDefault ? 'opt-out' : 'opt-in';
  const cc = await loadConsentLib(mode);
  cc.showPreferences();
}

/**
 * Opt-out regions load Google Analytics without a banner. Clarity stays off
 * until the visitor turns it on. Opt-in regions, GPC, and a failed geo lookup
 * keep the banner and load neither tag until Accept.
 */
export default async function initConsent() {
  if (started) return;
  started = true;
  try {
    const { copy } = copyFor(window.location.pathname);
    document.addEventListener('cookie-preferences', () => {
      showCookiePreferences();
    });
    mountSettingsButton(copy.settings);

    const stored = getStoredConsent();
    if (stored) {
      applyStored(stored);
      syncSettingsButton();
      return;
    }

    const mode = await detectConsentMode();
    if (mode === 'opt-out') {
      optOutDefault = true;
      loadGa();
      syncSettingsButton();
      return;
    }

    await loadConsentLib('opt-in');
    syncSettingsButton();
  } catch (err) {
    started = false;
    getConfig().log(err);
  }
}
