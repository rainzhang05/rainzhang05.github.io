import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LabelRow } from '@/components/site/LabelRow';

describe('LabelRow', () => {
  it('sets a label and what it labels in one row', () => {
    const { container } = render(
      <LabelRow label="Languages">
        <p>Python</p>
      </LabelRow>
    );

    const row = container.firstElementChild as HTMLElement;
    expect(row.tagName).toBe('DIV');
    expect(screen.getByText('Languages').parentElement).toBe(row);
    expect(screen.getByText('Python').parentElement?.parentElement).toBe(row);
  });

  it('can be a list item with an id, for a row that is jumped to', () => {
    render(
      <ul>
        <LabelRow as="li" id="row-work" label="2026">
          <p>Work</p>
        </LabelRow>
      </ul>
    );

    expect(screen.getByRole('listitem')).toHaveAttribute('id', 'row-work');
  });

  it('aligns the figures of a date only when asked to', () => {
    const { rerender } = render(<LabelRow label="Web">content</LabelRow>);
    expect(screen.getByText('Web')).not.toHaveClass('tabular');

    rerender(
      <LabelRow label="Sep – Dec 2025" tabular>
        content
      </LabelRow>
    );
    expect(screen.getByText('Sep – Dec 2025')).toHaveClass('tabular');
  });

  it('lets the content shrink, so a long line cannot push the page sideways', () => {
    render(
      <LabelRow label="Stack">
        <p>content</p>
      </LabelRow>
    );

    expect(screen.getByText('content').parentElement).toHaveClass('min-w-0');
  });
});
