import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import site from '../content/site.json';
import Header from './Header.jsx';

describe('Header', () => {
  it('closes the mobile menu after selecting a navigation link', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: site.openMenuLabel }));

    expect(screen.getByRole('navigation')).toHaveClass('is-open');
    expect(screen.getByRole('button', { name: site.closeMenuLabel }))
      .toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('link', { name: 'Om' }));

    expect(screen.getByRole('navigation')).toHaveClass('is-closed');
    expect(screen.getByRole('button', { name: site.openMenuLabel }))
      .toHaveAttribute('aria-expanded', 'false');
  });
});
