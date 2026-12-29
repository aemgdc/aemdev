import { expect } from '@esm-bundle/chai';
import { ALL_LOCALES } from '../../scripts/tracker/locales.js';
import { CONSENT_COPY, consentLanguage, copyFor } from '../../scripts/utils/consent-copy.js';

const KEYS = [
  'settings',
  'title',
  'description',
  'accept',
  'reject',
  'preferences',
  'preferencesTitle',
  'save',
  'close',
  'choiceTitle',
  'choice',
  'necessaryTitle',
  'necessary',
  'analyticsTitle',
  'analytics',
  'replayTitle',
  'replay',
];

describe('consent copy', () => {
  it('follows the locale prefix', () => {
    expect(consentLanguage('/de/articles/foo')).to.equal('de');
    expect(consentLanguage('/zh-cn/articles/foo')).to.equal('zh-cn');
    expect(consentLanguage('/en')).to.equal('en');
  });

  it('uses English off the locale trees', () => {
    expect(consentLanguage('/')).to.equal('en');
    expect(consentLanguage('/tracker/groups')).to.equal('en');
    expect(copyFor('/no-such-locale').lang).to.equal('en');
  });

  it('has a full translation for every site locale', () => {
    expect(Object.keys(CONSENT_COPY).sort()).to.deep.equal([...ALL_LOCALES].sort());
    ALL_LOCALES.forEach((code) => {
      KEYS.forEach((key) => {
        expect(CONSENT_COPY[code][key], `${code}.${key}`).to.be.a('string').and.not.empty;
      });
      expect(copyFor(`/${code}/articles/x`).lang).to.equal(code);
    });
  });
});
