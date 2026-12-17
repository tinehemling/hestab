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

        throw new Error(`Unknown content block type: ${block.type}`);
      })}
    </div>
  );
}