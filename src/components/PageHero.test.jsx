import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PageHero from './PageHero.jsx';

describe('PageHero', () => {
  it('prioritizes the hero image for loading', () => {
    render(
      <PageHero
        hero={{
          url: '/images/home-pasture.jpg',
          altText: 'Horses in a pasture',
          caption: 'Photo credit',
        }}
      />,
    );

    const image = screen.getByRole('img', { name: 'Horses in a pasture' });
    expect(image.getAttribute('loading')).toBe('eager');
    expect(image.getAttribute('fetchpriority')).toBe('high');
  });
});
