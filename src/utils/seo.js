export function getCanonicalUrl(pathname, siteUrl) {
  const siteRoot = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  const relativePath = pathname.replace(/^\/+|\/+$/g, '');
  return new URL(relativePath ? `${relativePath}/` : '.', siteRoot).href;
}

export function getAbsoluteAssetUrl(path, siteUrl) {
  const siteRoot = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  return new URL(path.replace(/^\/+/, ''), siteRoot).href;
}
