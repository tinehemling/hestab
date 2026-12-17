import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import site from '../content/site.json';
import ContactLinks from './ContactLinks.jsx';

describe('ContactLinks', () => {
  it('renders the same destinations as the footer with clear actions', () => {
    render(
      <ContactLinks
        label={site.footer.contactLinksLabel}
        items={site.footer.contactLinks}
      />,
    );

    expect(screen.getByRole('list', { name: site.footer.contactLinksLabel })).toBeTruthy();

    for (const item of site.footer.contactLinks) {
      expect(screen.getByRole('link', { name: item.ariaLabel }).getAttribute('href'))
        .toBe(item.href);
      expect(screen.getByText(item.actionLabel)).toBeTruthy();
    }
  });
});
