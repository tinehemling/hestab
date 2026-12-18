import { assetUrl } from '../utils/assetUrl.js';

export default function PageHero({ hero }) {
  if (!hero) {
    return null;
  }

  return (
    <figure className="page-hero">
      <img
        className="page-hero-image"
        src={assetUrl(hero.url)}
        alt={hero.altText}
        loading="eager"
        fetchpriority="high"
        width="1280"
        height="800"
      />
      <figcaption className="page-hero-caption">{hero.caption}</figcaption>
    </figure>
  );
}