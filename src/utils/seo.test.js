import { describe, expect, it } from 'vitest';
import { getAbsoluteAssetUrl, getCanonicalUrl } from './seo.js';

describe('SEO URL helpers', () => {
  const siteUrl = 'https://tinehemling.github.io/hestab/';

  it('creates canonical URLs under the configured Pages path', () => {
    expect(getCanonicalUrl('/', siteUrl)).toBe(siteUrl);
    expect(getCanonicalUrl('/contact', siteUrl)).toBe(`${siteUrl}contact/`);
  });

  it('creates absolute image URLs under the configured Pages path', () => {
    expect(getAbsoluteAssetUrl('/images/horse.jpg', siteUrl))
      .toBe(`${siteUrl}images/horse.jpg`);
  });
});
