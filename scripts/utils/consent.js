import {
  acceptedCategory,
  run,
  showPreferences,
  validConsent,
} from '../../deps/cookieconsent/cookieconsent.js';
import { getConfig, loadStyle } from '../ak.js';
import { CONSENT_COPY, copyFor } from './consent-copy.js';

const SETTINGS_ID = 'cookie-settings';

let started = false;
let tracking = false;

/** Known analytics cookies. Cleared when the analytics category is rejected. */
const ANALYTICS_COOKIES = [
  { name: /^_ga/ },
  { name: /^_gid/ },
  { name: /^_gat/ },
  { name: /^_gcl_/ },
  { name: '_clck' },
  { name: '_clsk' },
  { name: 'CLID' },
  { name: 'MUID' },
  { name: 'SM' },
  { name: 'MR' },
  { name: 'ANONCHK' },
];

function loadTracking() {
  if (tracking || !acceptedCategory('analytics')) return;
  tracking = true;
  import('./analytics.js');
  import('./clarity.js');
}

function modalOpen() {
  const root = document.documentElement;
  return root.classList.contains('show--consent')
    || root.classList.contains('show--preferences');
}

function syncSettingsButton() {
  const btn = document.getElementById(SETTINGS_ID);
  if (!btn) return;
  btn.hidden = modalOpen() || !validConsent();
}

function mountSettingsButton(label) {
  let btn = document.getElementById(SETTINGS_ID);
  if (!btn) {
    btn = document.createElement('button');
    btn.id = SETTINGS_ID;
    btn.type = 'button';
    btn.className = 'cookie-settings';
    btn.addEventListener('click', () => showPreferences());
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
      ],
    },
  };
}

function configFor(lang) {
  const translations = {};
  Object.entries(CONSENT_COPY).forEach(([code, copy]) => {
    translations[code] = translation(copy);
  });

  return {
    // Bump to ask again after the categories or the policy change.
    revision: 1,
    // Crawlers and automated browsers never get tracking, and they skip the banner.
    hideFromBots: true,

    cookie: {
      name: 'aemdev_cc',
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
      necessary: {
        enabled: true,
        readOnly: true,
      },
      analytics: {
        autoClear: { cookies: ANALYTICS_COOKIES },
      },
    },

    onConsent: () => {
      loadTracking();
      syncSettingsButton();
    },
    onChange: () => {
      loadTracking();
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

/**
 * Show the banner and load analytics only after an explicit opt-in.
 * Called from lazy.js, after the first section has painted.
 */
export default async function initConsent() {
  if (started) return;
  started = true;
  try {
    const { codeBase } = getConfig();
    await loadStyle(`${codeBase}/deps/cookieconsent/cookieconsent.css`);
    await loadStyle(`${codeBase}/styles/cookie-consent.css`);
    const { lang, copy } = copyFor(window.location.pathname);
    await run(configFor(lang));
    mountSettingsButton(copy.settings);
  } catch (err) {
    started = false;
    getConfig().log(err);
  }
}
