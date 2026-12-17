import { assetUrl } from '../utils/assetUrl.js';

export default function SocialIcons({ items }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <ul className="social-icons" aria-label="Kontaktuppgifter och sociala medier">
      {items.map((item) => (
        <li key={item.label}>
          <a
            className="social-link"
            href={item.href}
            aria-label={item.ariaLabel}
            rel="noopener noreferrer"
            target="_blank"
          >
            <img
              className="social-icon"
              src={assetUrl(item.iconUrl)}
              alt=""
              width="24"
              height="24"
              aria-hidden="true"
              loading="lazy"
            />
            <span className="social-label">{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}