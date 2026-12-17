import { assetUrl } from '../utils/assetUrl.js';

export default function ContactLinks({ label, items }) {
  return (
    <ul className="contact-links" aria-label={label}>
      {items.map((item) => (
        <li key={item.href}>
          <a className="contact-option" href={item.href} aria-label={item.ariaLabel}>
            <img
              className="contact-option-icon"
              src={assetUrl(item.iconUrl)}
              alt=""
              width="32"
              height="32"
              aria-hidden="true"
              loading="lazy"
            />
            <span className="contact-option-copy">
              <span className="contact-option-label">{item.label}</span>
              <span className="contact-option-action">{item.actionLabel}</span>
            </span>
            <span className="contact-option-arrow" aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
