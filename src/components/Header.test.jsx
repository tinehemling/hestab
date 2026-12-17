import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Header from './Header.jsx';

describe('Header', () => {
  it('closes the mobile menu after selecting a navigation link', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const toggle = screen.getByRole('button', { name: 'Öppna eller stäng huvudmenyn' });
    fireEvent.click(toggle);

    expect(screen.getByRole('navigation')).toHaveClass('is-open');

    fireEvent.click(screen.getByRole('link', { name: 'Om HESTAB' }));

    expect(screen.getByRole('navigation')).toHaveClass('is-closed');
  });
});
