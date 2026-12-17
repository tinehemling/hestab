export default function ParagraphList({ items }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="paragraph-list">
      {items.map((text, index) => (
        <p key={index} className="paragraph">
          {text}
        </p>
      ))}
    </div>
  );
}