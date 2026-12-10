import { expect } from '@esm-bundle/chai';
import sinon from 'sinon';
import decorate from '../../blocks/blog-post-hero/blog-post-hero.js';

const bioDoc = (name) => `
  <div>
    <div class="bio">
      <div><div>Name</div><div>${name}</div></div>
      <div><div>Title</div><div>Managing Director</div></div>
    </div>
  </div>`;

function setMeta(name, value) {
  document.head.querySelectorAll(`meta[name="${name}"]`).forEach((m) => m.remove());
  if (value === null || value === undefined) return;
  const meta = document.createElement('meta');
  meta.setAttribute('name', name);
  meta.setAttribute('content', value);
  document.head.append(meta);
}

function mount() {
  const section = document.createElement('div');
  section.className = 'section';
  const block = document.createElement('div');
  block.className = 'blog-post-hero';
  section.append(block);
  document.body.append(section);
  return block;
}

describe('blocks/blog-post-hero author byline', () => {
  let fetchStub;

  afterEach(() => {
    fetchStub?.restore();
    fetchStub = null;
    setMeta('author', null);
    setMeta('og:title', null);
    document.querySelectorAll('.section').forEach((el) => el.remove());
  });

  it('replaces an author slug with the name from that bio', async () => {
    fetchStub = sinon.stub(window, 'fetch').callsFake((url) => {
      if (String(url).includes('/en/fragments/bios/roman-mueller')) {
        return Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(bioDoc('Roman Mueller')) });
      }
      return Promise.resolve({ ok: false, status: 404, text: () => Promise.resolve('') });
    });
    setMeta('author', 'roman-mueller');
    setMeta('og:title', 'The AEM Grand Slam');
    const block = mount();
    decorate(block);

    const byline = block.querySelector('.bph-byline-meta');
    expect(byline.textContent.startsWith('roman-mueller')).to.equal(true);

    await fetchStub.firstCall.returnValue;
    await new Promise((resolve) => { setTimeout(resolve, 0); });

    expect(byline.textContent.startsWith('Roman Mueller')).to.equal(true);
    expect(byline.textContent).to.not.contain('roman-mueller');
  });

  it('leaves a display-name author alone and does not fetch a bio', async () => {
    fetchStub = sinon.stub(window, 'fetch').resolves({ ok: false, status: 404, text: () => Promise.resolve('') });
    setMeta('author', 'Tad Reeves');
    setMeta('og:title', 'A display name');
    const block = mount();
    decorate(block);

    await new Promise((resolve) => { setTimeout(resolve, 0); });
    expect(block.querySelector('.bph-byline-meta').textContent.startsWith('Tad Reeves')).to.equal(true);
    expect(fetchStub.called).to.equal(false);
  });
});
