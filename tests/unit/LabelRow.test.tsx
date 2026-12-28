import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LabelRow } from '@/components/site/LabelRow';

describe('LabelRow', () => {
  it('sets a label and what it labels side by side on the page’s two lines', () => {
    const { container } = render(
      <LabelRow label="Languages">
        <p>Python</p>
      </LabelRow>
    );

    const row = container.firstElementChild as HTMLElement;
    expect(row.tagName).toBe('DIV');
    expect(row).toHaveClass('grid', 'md:grid-cols-lines', 'gap-x-lines');
    expect(row.children).toHaveLength(2);
    expect(row.children[0]).toHaveTextContent('Languages');
    expect(row.children[1]).toHaveTextContent('Python');
  });

  it('is a term and its description inside a list of them', () => {
    render(
      <dl>
        <LabelRow pair label="Email">
          rain@example.com
        </LabelRow>
      </dl>
    );

    expect(screen.getByText('Email').closest('dt')).toBeInTheDocument();
    expect(screen.getByText('rain@example.com').tagName).toBe('DD');
  });

  it('stands on the content line with no label, and leaves no gap for one on a phone', () => {
    const { container } = render(
      <LabelRow>
        <p>Lead</p>
      </LabelRow>
    );
    const [label, content] = Array.from(container.firstElementChild!.children);

    expect(label).toHaveTextContent('');
    expect(label).toHaveClass('hidden', 'md:block');
    expect(content).toHaveTextContent('Lead');
  });

  it('carries a mark with the label, not with the content', () => {
    render(
      <LabelRow label="Sep – Dec 2025" mark={<img src="/logos/x.png" alt="Company" />} tabular>
        <h3>Engineer</h3>
      </LabelRow>
    );

    const label = screen.getByText('Sep – Dec 2025').parentElement!;
    expect(label).toContainElement(screen.getByAltText('Company'));
    expect(label).not.toContainElement(screen.getByRole('heading'));
  });

  it('heads its content on a phone, unless it is a date with a title under it', () => {
    const { rerender } = render(<LabelRow label="How it works">text</LabelRow>);
    expect(screen.getByText('How it works')).toHaveClass('font-medium', 'text-ink');

    rerender(
      <LabelRow label="Sep – Dec 2025" tabular>
        text
      </LabelRow>
    );
    expect(screen.getByText('Sep – Dec 2025')).not.toHaveClass('font-medium');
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
