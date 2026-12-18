import SocialIcons from './SocialIcons.jsx';
import site from '../content/site.json';

export default function Footer() {
  const footer = site.footer;

  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <div className="footer-inner">
        <div>
          <h2 id="footer-heading" className="footer-heading">{footer.heading}</h2>
          {footer.description && (
            <p className="footer-description">{footer.description}</p>
          )}
        </div>
        <SocialIcons items={footer.contactLinks} label={footer.contactLinksLabel} />

        <p className="footer-copyright">
          {footer.copyrightText.replace('{year}', String(new Date().getFullYear()))}
        </p>
      </div>
    </footer>
  );
}
