# Cookie consent

## Decision

Use [CookieConsent v3](https://cookieconsent.orestbida.com/) (`vanilla-cookieconsent` 3.3.1, MIT, zero dependencies).

It is vanilla JS, so it loads as a normal Edge Delivery module. The build is vendored under `deps/cookieconsent/` (same origin, after first paint) rather than a third-party CDN. Klaro and tarteaucitron are free but several times larger. Osano's old cookieconsent script is unmaintained. OneTrust, Cookiebot, and Termly are not free.

Google Analytics (`scripts/utils/analytics.js`) and Microsoft Clarity (`scripts/utils/clarity.js`) are the only scripts that set tracking cookies. Both move behind an opt-in `analytics` category. Adobe RUM stays in `head.html`: it is the platform's own beacon and is not gated.

The banner is site chrome, not a block. Authors do not place it. It has to run on every page, including pages with no main content, and the copy is one legal choice rather than page content. A `Cookies` button reopens the choice after it is saved, so withdrawing consent does not depend on a footer link an author could delete. There is no privacy-policy page in the query index, so the banner does not link to one.

## Acceptance criteria

### Functional
- [ ] First visit shows one banner, in the locale of the URL (`/de/…` in German, `/` and non-locale paths in English).
- [ ] Accept and Reject are both present, the same size, and keyboard reachable.
- [ ] Reject leaves the page without requests to `googletagmanager.com` or `clarity.ms`.
- [ ] Accept loads Google Analytics and Microsoft Clarity.
- [ ] A later visit remembers the choice and does not show the banner again.
- [ ] The Cookies button reopens preferences. Rejecting analytics there clears known analytics cookies.
- [ ] The banner does not block scrolling.

### Edge cases
- [ ] Reload after Reject still does not load analytics.
- [ ] Accept after a previous Reject on a new page load does load analytics.
- [ ] Every locale in `scripts/tracker/locales.js` has a full translation.
- [ ] A path outside the locale trees (`/`, `/tracker/…`) uses English.

### Responsive
- [ ] Mobile (< 768px): bar stays on screen, buttons wrap, targets stay easy to tap.
- [ ] Tablet and desktop: same bar, text constrained, buttons in a row.

### Author experience
- [ ] No block to place. Copy lives in `scripts/utils/consent-copy.js`.
- [ ] Bump `revision` in `scripts/utils/consent.js` to ask again after the categories change.

### Definition of done
- [ ] Criteria above pass in the browser on the local dev server.
- [ ] `npm run lint` and `npm test` pass.
- [ ] No console errors from the banner on the homepage.
