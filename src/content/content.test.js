import { existsSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import about from './about.json';
import contact from './contact.json';
import home from './home.json';
import notFound from './notFound.json';
import possibleCauses from './possibleCauses.json';
import site from './site.json';
import what from './what.json';
import whenItHelps from './whenItHelps.json';
import whenToAvoid from './whenToAvoid.json';

const pages = {
  home,
  about,
  what,
  whenItHelps,
  whenToAvoid,
  possibleCauses,
  contact,
  notFound,
};
const publicDirectory = resolve(process.cwd(), 'public');

function expectText(value, description) {
  expect(typeof value, description).toBe('string');
  expect(value.trim().length, description).toBeGreaterThan(0);
}

function expectPublicAsset(url, description) {
  expectText(url, description);
  expect(url.startsWith('/'), `${description} must be a public path`).toBe(true);

  const assetPath = resolve(publicDirectory, url.slice(1));
  const relativePath = relative(publicDirectory, assetPath);
  expect(relativePath.startsWith('..'), `${description} must stay in public/`).toBe(false);
  expect(existsSync(assetPath), `${description} must exist`).toBe(true);
}

describe('Editorial content', () => {
  for (const [pageName, page] of Object.entries(pages)) {
    it(`${pageName} has valid page content`, () => {
      expectText(page.title, `${pageName}.title`);
      expectText(page.seo.title, `${pageName}.seo.title`);
      expectText(page.seo.description, `${pageName}.seo.description`);
      expect(Array.isArray(page.blocks), `${pageName}.blocks must be an array`).toBe(true);
      if (page.bodyStyle !== undefined) {
        expect(page.bodyStyle, `${pageName}.bodyStyle`).toBe('letter');
      }
      if (pageName === 'contact' || pageName === 'home') {
        expect(page.blocks).toHaveLength(0);
      } else {
        expect(page.blocks.length, `${pageName}.blocks must not be empty`).toBeGreaterThan(0);
      }
      expect(page).toHaveProperty('hero');
      expect(Boolean(page.seo.noindex), `${pageName} noindex setting`).toBe(pageName === 'notFound');

      if (page.hero) {
        expectPublicAsset(page.hero.url, `${pageName}.hero.url`);
        expectText(page.hero.altText, `${pageName}.hero.altText`);
        expectText(page.hero.caption, `${pageName}.hero.caption`);
      }

      if (page.veterinaryNotice) {
        expectText(page.veterinaryNotice.heading, `${pageName}.veterinaryNotice.heading`);
        expectText(page.veterinaryNotice.text, `${pageName}.veterinaryNotice.text`);
      }

      for (const [index, block] of page.blocks.entries()) {
        if (block.type === 'paragraph') {
          expectText(block.text, `${pageName}.blocks[${index}].text`);
        } else if (block.type === 'section') {
          expectText(block.heading, `${pageName}.blocks[${index}].heading`);
          expectText(block.text, `${pageName}.blocks[${index}].text`);
        } else if (block.type === 'list') {
          expect(Array.isArray(block.items), `${pageName}.blocks[${index}].items must be an array`).toBe(true);
          expect(block.items.length, `${pageName}.blocks[${index}].items must not be empty`).toBeGreaterThan(0);
          block.items.forEach((item, itemIndex) => {
            expectText(item, `${pageName}.blocks[${index}].items[${itemIndex}]`);
          });
        } else if (block.type === 'links') {
          expectText(block.heading, `${pageName}.blocks[${index}].heading`);
          expect(Array.isArray(block.items), `${pageName}.blocks[${index}].items must be an array`).toBe(true);
          expect(block.items.length, `${pageName}.blocks[${index}].items must not be empty`).toBeGreaterThan(0);
          block.items.forEach((item, itemIndex) => {
            expectText(item.label, `${pageName}.blocks[${index}].items[${itemIndex}].label`);
            expectText(item.url, `${pageName}.blocks[${index}].items[${itemIndex}].url`);
            expect(item.url.startsWith('/'), `${pageName}.blocks[${index}].items[${itemIndex}].url must be internal`)
              .toBe(true);
          });
        } else {
          throw new Error(`${pageName}.blocks[${index}] has unsupported type "${block.type}"`);
        }
      }

      if (page.cta) {
        expectText(page.cta.text, `${pageName}.cta.text`);
        expectText(page.cta.url, `${pageName}.cta.url`);
      }
    });
  }

  it('shows matching veterinary guidance on both decision pages', () => {
    expect(whenItHelps.veterinaryNotice).toEqual(whenToAvoid.veterinaryNotice);
  });

  it('site metadata, logo, and contact links are complete', () => {
    expectText(site.siteName, 'site.siteName');
    expect(new URL(site.siteUrl).protocol).toBe('https:');
    expect(site.siteUrl.endsWith('/')).toBe(true);
    expectPublicAsset(site.logoUrl, 'site.logoUrl');
    expectText(site.navLabel, 'site.navLabel');
    expectText(site.navGroupLabel, 'site.navGroupLabel');
    expectText(site.openMenuLabel, 'site.openMenuLabel');
    expectText(site.closeMenuLabel, 'site.closeMenuLabel');
    for (const [listName, items] of Object.entries({
      navGroupItems: site.navGroupItems,
      navItems: site.navItems,
    })) {
      items.forEach((item, index) => {
        expectText(item.label, `site.${listName}[${index}].label`);
        expectText(item.path, `site.${listName}[${index}].path`);
      });
    }

    expectText(site.footer.heading, 'site.footer.heading');
    if (site.footer.description) {
      expectText(site.footer.description, 'site.footer.description');
    }
    expectText(site.footer.contactLinksLabel, 'site.footer.contactLinksLabel');
    expectText(site.footer.copyrightText, 'site.footer.copyrightText');

    for (const [index, link] of site.footer.contactLinks.entries()) {
      expectText(link.label, `site.footer.contactLinks[${index}].label`);
      expectText(link.actionLabel, `site.footer.contactLinks[${index}].actionLabel`);
      expectText(link.ariaLabel, `site.footer.contactLinks[${index}].ariaLabel`);
      expectText(link.href, `site.footer.contactLinks[${index}].href`);
      expectPublicAsset(link.iconUrl, `site.footer.contactLinks[${index}].iconUrl`);
    }
  });
});
