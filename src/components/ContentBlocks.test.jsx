import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ContentBlocks from './ContentBlocks.jsx';

describe('ContentBlocks', () => {
  it('renders paragraphs, sections, and lists from editorial blocks', () => {
    render(
      <ContentBlocks
        blocks={[
          { type: 'paragraph', text: 'Introductory text.' },
          { type: 'section', heading: 'A section', text: 'Section text.' },
          { type: 'list', items: ['First item', 'Second item'] },
        ]}
      />,
    );

    expect(screen.getByText('Introductory text.')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'A section' })).toBeTruthy();
    expect(screen.getByText('Section text.')).toBeTruthy();

    const list = screen.getByRole('list');
    expect(within(list).getByText('First item')).toBeTruthy();
    expect(within(list).getByText('Second item')).toBeTruthy();
  });
});
