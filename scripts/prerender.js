import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';
import { getAbsoluteAssetUrl, getCanonicalUrl } from '../src/utils/seo.js';

const rootDirectory = process.cwd();
const outputDirectory = path.join(rootDirectory, 'dist');
const basename = (process.env.VITE_BASE_PATH || '/').replace(/\/+$/g, '') || '/';
const vite = await createServer({
  mode: 'production',
  server: {
    middlewareMode: true,
    hmr: false,
    open: false,
  },
  appType: 'custom',
  logLevel: 'error',
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function escapeXml(value) {
  return escapeHtml(value);
}

function routeOutputPath(route) {
  const relativeRoute = route.replace(/^\/+|\/+$/g, '');
  return path.join(outputDirectory, relativeRoute, 'index.html');
}

function routerLocation(route) {
  return basename === '/' ? route : `${basename}${route === '/' ? '/' : route}`;
}

function renderDocument(template, appMarkup, page, pathname, site, structuredData) {
  const canonicalUrl = getCanonicalUrl(pathname, site.siteUrl);
  const imageUrl = getAbsoluteAssetUrl(page.hero?.url || site.logoUrl, site.siteUrl);
  const title = escapeHtml(page.seo.title);
  const description = escapeHtml(page.seo.description);
  const robots = page.seo.noindex ? 'noindex,follow' : 'index,follow';
  const canonical = page.seo.noindex
    ? ''
    : `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
  const schema = structuredData
    ? `<script id="site-structured-data" type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`
    : '<script id="site-structured-data" type="application/ld+json"></script>';
  const rootPlaceholder = '<div id="root"></div>';

  if (!template.includes(rootPlaceholder)) {
    throw new Error('Could not find the application root in dist/index.html');
  }

  return template
    .replace(rootPlaceholder, `<div id="root">${appMarkup}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/i, `<meta name="description" content="${description}" />`)
    .replace(/<meta name="robots" content="[^"]*" \/>/i, `<meta name="robots" content="${robots}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/i, canonical)
    .replace(/<meta property="og:title" content="[^"]*" \/>/i, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/i, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/i, `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`)
    .replace(/<meta property="og:image" content="[^"]*" \/>/i, `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*" \/>/i, `<meta property="og:image:alt" content="${escapeHtml(page.hero?.altText || site.logoAlt)}" />`)
    .replace(/<script id="site-structured-data" type="application\/ld\+json"><\/script>/i, schema);
}

try {
  const [{ default: App }, { pageRoutes, notFound }, { default: site }] = await Promise.all([
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/content/pages.js'),
    vite.ssrLoadModule('/src/content/site.json'),
  ]);
  const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.siteName,
    url: site.siteUrl,
    logo: getAbsoluteAssetUrl(site.logoUrl, site.siteUrl),
    email: site.footer.contact.email,
    telephone: site.footer.contact.phone,
    sameAs: site.footer.contactLinks
      .filter((link) => link.href.startsWith('https://'))
      .map((link) => link.href),
  };

  for (const { path: route, content } of pageRoutes) {
    const appMarkup = renderToString(
      React.createElement(
        StaticRouter,
        { basename, location: routerLocation(route) },
        React.createElement(App),
      ),
    );
    const html = renderDocument(template, appMarkup, content, route, site, structuredData);
    const outputPath = routeOutputPath(route);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
  }

  const notFoundMarkup = renderToString(
    React.createElement(
      StaticRouter,
      { basename, location: routerLocation('/__not-found__') },
      React.createElement(App),
    ),
  );
  await writeFile(
    path.join(outputDirectory, '404.html'),
    renderDocument(template, notFoundMarkup, notFound, '/__not-found__', site),
  );

  const sitemapEntries = pageRoutes.map(({ path: route }) => (
    `  <url><loc>${escapeXml(getCanonicalUrl(route, site.siteUrl))}</loc></url>`
  ));
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap);
  await writeFile(
    path.join(outputDirectory, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', site.siteUrl).href}\n`,
  );
} finally {
  await vite.close();
}
