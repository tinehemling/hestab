import { Link } from 'react-router-dom';
import PageHero from './PageHero.jsx';
import ContentBlocks from './ContentBlocks.jsx';

export default function PageLayout({ content }) {
  return (
    <article className="page" aria-labelledby="page-heading">
      <PageHero hero={content.hero} />
      <h1 id="page-heading" className="page-heading">{content.title}</h1>
      {content.subtitle && <p className="page-subtitle">{content.subtitle}</p>}
      <ContentBlocks blocks={content.blocks} />
      {content.cta && (
        <Link className="cta" to={content.cta.url}>{content.cta.text}</Link>
      )}
    </article>
  );
}
