import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import PageLayout from './PageLayout.jsx';

beforeEach(() => {
  document.head.innerHTML = `
    <meta name="description" content="" />
    <meta name="robots" content="" />
    <meta property="og:title" content="" />
    <meta property="og:description" content="" />
    <meta property="og:url" content="" />
    <meta property="og:image" content="" />
    <meta property="og:image:alt" content="" />
  `;
});

afterEach(cleanup);

const pageContent = {
  title: 'När passar lymfmassage?',
  seo: {
    title: 'När passar lymfmassage? | HESTAB',
    description: 'Information om lymfmassage.',
  },
  hero: null,
  blocks: [],
};

describe('PageLayout', () => {
  it('renders the veterinary notice when provided', () => {
    const content = {
      ...pageContent,
      veterinaryNotice: {
        heading: 'Obs',
        text: 'Vid sjukdom, smärta eller plötsliga symtom: kontakta veterinär innan du bokar.',
      },
    };

    render(
      <MemoryRouter>
        <PageLayout content={content} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('region', { name: content.veterinaryNotice.heading }))
      .toHaveTextContent(content.veterinaryNotice.text);
  });

  it('does not render a veterinary notice when the page has none', () => {
    render(
      <MemoryRouter>
        <PageLayout content={pageContent} />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('region', { name: 'Obs' }))
      .not.toBeInTheDocument();
  });
});
