import { Link } from 'react-router-dom';
import PageHero from './PageHero.jsx';
import ParagraphList from './ParagraphList.jsx';

export default function PageLayout({ content }) {
  return (
    <article className="page" aria-labelledby="page-heading">
      <PageHero hero={content.hero} />
      <h1 id="page-heading" className="page-heading">{content.title}</h1>
      {content.subtitle && <p className="page-subtitle">{content.subtitle}</p>}
      <ParagraphList items={content.paragraphs} />
      {content.sections?.map((section) => (
        <section className="page-section" key={section.heading}>
          <h2 className="section-heading">{section.heading}</h2>
          <p className="paragraph">{section.text}</p>
        </section>
      ))}
      {content.cta && (
        <Link className="cta" to={content.cta.url}>{content.cta.text}</Link>
      )}
    </article>
  );
}
