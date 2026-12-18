import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from './Footer.jsx';

describe('Footer', () => {
  it('renders the current year in the copyright text', () => {
    render(<Footer />);

    expect(screen.getByText(`© ${new Date().getFullYear()} HESTAB`)).toBeTruthy();
  });

  it('omits the description when it is empty', () => {
    const { container } = render(<Footer />);

    expect(container.querySelector('.footer-description')).toBeNull();
  });
});
