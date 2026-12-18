import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import site from '../content/site.json';
import Header from './Header.jsx';

afterEach(cleanup);

describe('Header', () => {
  it('closes the mobile menu after selecting a navigation link', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const dropdownToggle = screen.getByRole('button', { name: site.navGroupLabel });
    expect(dropdownToggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(dropdownToggle);
    expect(dropdownToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Vad är lymfmassage?' }))
      .toHaveAttribute('href', '/what');
    expect(screen.getByRole('link', { name: 'Om' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Kontakt' })).toHaveAttribute('href', '/contact');

    fireEvent.click(screen.getByRole('button', { name: site.openMenuLabel }));

    expect(screen.getByRole('navigation')).toHaveClass('is-open');
    expect(screen.getByRole('button', { name: site.closeMenuLabel }))
      .toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: 'Om' }));

    expect(screen.getByRole('navigation')).toHaveClass('is-closed');
    expect(screen.getByRole('button', { name: site.navGroupLabel }))
      .toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: site.openMenuLabel }))
      .toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the dropdown before the mobile menu with Escape', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: site.openMenuLabel }));
    const dropdownToggle = screen.getByRole('button', { name: site.navGroupLabel });
    fireEvent.click(dropdownToggle);
    const navigationLink = screen.getByRole('link', { name: 'Vad är lymfmassage?' });
    navigationLink.focus();
    fireEvent.keyDown(navigationLink, { key: 'Escape' });

    expect(screen.getByRole('navigation')).toHaveClass('is-open');
    expect(dropdownToggle).toHaveAttribute('aria-expanded', 'false');
    expect(dropdownToggle).toHaveFocus();

    fireEvent.keyDown(dropdownToggle, { key: 'Escape' });

    expect(screen.getByRole('navigation')).toHaveClass('is-closed');
    expect(screen.getByRole('button', { name: site.openMenuLabel }))
      .toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: site.openMenuLabel })).toHaveFocus();
  });

  it('marks the dropdown as active when one of its pages is current', () => {
    render(
      <MemoryRouter initialEntries={['/what']}>
        <Header />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: site.navGroupLabel }))
      .toHaveClass('is-active');
  });
});
