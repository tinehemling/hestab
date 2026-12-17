import { Link } from 'react-router-dom';

export default function ContentBlocks({ blocks, className }) {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      {blocks.map((block, index) => {
        if (block.type === 'paragraph') {
          return (
            <p className="paragraph" key={index}>
              {block.text}
            </p>
          );
        }

        if (block.type === 'section') {
          return (
            <section className="page-section" key={index}>
              <h2 className="section-heading">{block.heading}</h2>
              <p className="paragraph">{block.text}</p>
            </section>
          );
        }

        if (block.type === 'list') {
          return (
            <ul className="content-list" key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'links') {
          const headingId = `related-links-heading-${index}`;

          return (
            <nav className="related-links" aria-labelledby={headingId} key={index}>
              <h2 className="section-heading" id={headingId}>{block.heading}</h2>
              <ul className="related-links-list">
                {block.items.map((item) => (
                  <li key={item.url}>
                    <Link className="related-link" to={item.url}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        }

        throw new Error(`Unknown content block type: ${block.type}`);
      })}
    </div>
  );
}