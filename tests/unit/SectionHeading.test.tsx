import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';

describe('SectionHeading', () => {
  it('is a level-2 heading, so each section sits under the page h1', () => {
    render(<SectionHeading>Experience</SectionHeading>);

    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
  });

  it('can carry an id for a linked section', () => {
    render(<SectionHeading id="work">Work</SectionHeading>);

    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute('id', 'work');
  });

  it('is title type on the home page, and the document’s ruled label on the resume', () => {
    const { rerender } = render(<SectionHeading>経歴</SectionHeading>);
    // Capitals are no help to a page that is also read in Japanese.
    expect(screen.getByRole('heading')).toHaveClass('text-title');
    expect(screen.getByRole('heading')).not.toHaveClass('uppercase');

    rerender(<SectionHeading rule>Experience</SectionHeading>);
    expect(screen.getByRole('heading')).toHaveClass('uppercase', 'text-label');
    expect(screen.getByRole('heading').parentElement).toHaveClass('border-b');
  });
});

describe('Eyebrow', () => {
  it('renders a div by default', () => {
    const { container } = render(<Eyebrow>Stack</Eyebrow>);

    expect(container.firstElementChild?.tagName).toBe('DIV');
    expect(screen.getByText('Stack')).toBeInTheDocument();
  });

  it('can be rendered as another element', () => {
    const { container } = render(<Eyebrow as="span">Stack</Eyebrow>);

    expect(container.firstElementChild?.tagName).toBe('SPAN');
  });
});
