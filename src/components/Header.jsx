import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import site from '../content/site.json';
import { assetUrl } from '../utils/assetUrl.js';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <img
            className="brand-logo"
            src={assetUrl(site.logoUrl)}
            alt={site.logoAlt}
          />
          <span className="brand-name">{site.siteName}</span>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label={site.toggleMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? site.closeMenuLabel : site.openMenuLabel}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'primary-nav is-open' : 'primary-nav is-closed'}
          aria-label={site.navLabel}
        >
          <ul>
            {site.navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
