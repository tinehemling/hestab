import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import ContentBlocks from './ContentBlocks.jsx';

describe('ContentBlocks', () => {
  it('renders paragraphs, sections, lists, and related links from editorial blocks', () => {
    render(
      <MemoryRouter>
        <ContentBlocks
          blocks={[
            { type: 'paragraph', text: 'Introductory text.' },
            { type: 'section', heading: 'A section', text: 'Section text.' },
            { type: 'list', items: ['First item', 'Second item'] },
            {
              type: 'links',
              heading: 'Read more',
              items: [{ label: 'What is lymph massage?', url: '/what' }],
            },
          ]}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText('Introductory text.')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'A section' })).toBeTruthy();
    expect(screen.getByText('Section text.')).toBeTruthy();

    const list = screen.getAllByRole('list')[0];
    expect(within(list).getByText('First item')).toBeTruthy();
    expect(within(list).getByText('Second item')).toBeTruthy();

    const relatedLinks = screen.getByRole('navigation', { name: 'Read more' });
    expect(within(relatedLinks).getByRole('link', { name: 'What is lymph massage?' }).getAttribute('href'))
      .toBe('/what');
  });
});
