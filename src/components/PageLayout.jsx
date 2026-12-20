import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import PageHero from './PageHero.jsx';
import ContentBlocks from './ContentBlocks.jsx';
import site from '../content/site.json';
import { getAbsoluteAssetUrl, getCanonicalUrl } from '../utils/seo.js';

export default function PageLayout({ content, children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = getCanonicalUrl(pathname, site.siteUrl);
    const imageUrl = getAbsoluteAssetUrl(content.hero?.url || site.logoUrl, site.siteUrl);

    document.title = content.seo.title;
    document.querySelector('meta[name="description"]')
      .setAttribute('content', content.seo.description);
    document.querySelector('meta[name="robots"]')
      .setAttribute('content', content.seo.noindex ? 'noindex,follow' : 'index,follow');
    document.querySelector('meta[property="og:title"]')
      .setAttribute('content', content.seo.title);
    document.querySelector('meta[property="og:description"]')
      .setAttribute('content', content.seo.description);
    document.querySelector('meta[property="og:url"]')
      .setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:image"]')
      .setAttribute('content', imageUrl);
    document.querySelector('meta[property="og:image:alt"]')
      .setAttribute('content', content.hero?.altText || site.logoAlt);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (content.seo.noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }
  }, [content, pathname]);

  return (
    <article className="page" aria-labelledby="page-heading">
      <div className="page-intro">
        <PageHero hero={content.hero} />
        <h1 id="page-heading" className="page-heading">{content.title}</h1>
      </div>
      {content.subtitle && <p className="page-subtitle">{content.subtitle}</p>}
      {content.veterinaryNotice && (
        <section className="veterinary-notice" aria-labelledby="veterinary-notice-heading">
          <h2 id="veterinary-notice-heading">{content.veterinaryNotice.heading}</h2>
          <p>{content.veterinaryNotice.text}</p>
        </section>
      )}
      <ContentBlocks
        blocks={content.blocks}
        className={content.bodyStyle === 'letter' ? 'letter-content' : undefined}
      />
      {children}
      {content.cta && (
        <Link className="cta" to={content.cta.url}>{content.cta.text}</Link>
      )}
    </article>
  );
}
