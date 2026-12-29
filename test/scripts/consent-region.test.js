import { expect } from '@esm-bundle/chai';
import {
  countryFromTrace,
  detectConsentMode,
  modeForCountry,
} from '../../scripts/utils/consent-region.js';

describe('consent region', () => {
  it('reads the country from a Cloudflare trace', () => {
    expect(countryFromTrace('fl=1\nloc=US\ncolo=MIA\n')).to.equal('US');
    expect(countryFromTrace('loc=usa\n')).to.equal(null);
  });

  it('opts out only for a verified country outside the opt-in list', () => {
    expect(modeForCountry('US')).to.equal('opt-out');
    expect(modeForCountry('SG')).to.equal('opt-out');
    expect(modeForCountry('DE')).to.equal('opt-in');
    expect(modeForCountry('GB')).to.equal('opt-in');
    expect(modeForCountry('CA')).to.equal('opt-in');
    expect(modeForCountry(null)).to.equal('opt-in');
  });

  it('fails closed when the lookup fails or privacy signals are set', async () => {
    const human = { userAgent: 'Mozilla/5.0', webdriver: false, globalPrivacyControl: false };
    expect(await detectConsentMode(async () => ({ ok: false }), human)).to.equal('opt-in');
    expect(await detectConsentMode(async () => { throw new Error('offline'); }, human)).to.equal('opt-in');
    expect(await detectConsentMode(async () => ({
      ok: true,
      text: async () => 'loc=US\n',
    }), { ...human, globalPrivacyControl: true })).to.equal('opt-in');
    expect(await detectConsentMode(async () => ({
      ok: true,
      text: async () => 'loc=US\n',
    }), human)).to.equal('opt-out');
  });
});
