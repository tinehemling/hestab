import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import site from '../content/site.json';
import { assetUrl } from '../utils/assetUrl.js';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { pathname } = useLocation();
  const dropdownHasActiveItem = site.navGroupItems.some((item) => item.path === pathname);
  const menuToggleRef = useRef(null);
  const dropdownRef = useRef(null);
  const dropdownToggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen && !dropdownOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
          dropdownToggleRef.current?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          menuToggleRef.current?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [dropdownOpen, menuOpen]);

  useEffect(() => {
    if (!dropdownOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [dropdownOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink
          className="brand"
          to="/"
          onClick={() => {
            setMenuOpen(false);
            setDropdownOpen(false);
          }}
        >
          <img
            className="brand-logo"
            src={assetUrl(site.logoUrl)}
            alt=""
          />
          <span className="brand-name">{site.siteName}</span>
        </NavLink>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? site.closeMenuLabel : site.openMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setDropdownOpen(false);
          }}
        >
          <span className={menuOpen ? 'menu-icon is-open' : 'menu-icon'} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'primary-nav is-open' : 'primary-nav is-closed'}
          aria-label={site.navLabel}
        >
          <div
            className="nav-dropdown"
            ref={dropdownRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setDropdownOpen(false);
              }
            }}
          >
            <button
              ref={dropdownToggleRef}
              className={dropdownHasActiveItem ? 'nav-dropdown-toggle is-active' : 'nav-dropdown-toggle'}
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="lymphatic-info-menu"
              onClick={() => setDropdownOpen((open) => !open)}
            >
              {site.navGroupLabel}
              <span className="nav-dropdown-chevron" aria-hidden="true" />
            </button>
            <ul
              id="lymphatic-info-menu"
              className={dropdownOpen ? 'nav-dropdown-menu is-open' : 'nav-dropdown-menu'}
            >
              {site.navGroupItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                    to={item.path}
                    onClick={() => {
                      setMenuOpen(false);
                      setDropdownOpen(false);
                    }}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <ul className="nav-standalone-items">
            {site.navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                  to={item.path}
                  onClick={() => {
                    setMenuOpen(false);
                    setDropdownOpen(false);
                  }}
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
