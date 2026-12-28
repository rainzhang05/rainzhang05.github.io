import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { BackgroundSection } from '@/components/site/BackgroundSection';
import { en } from '@/lib/content';

describe('BackgroundSection', () => {
  it('anchors itself at the id the footer links to', () => {
    const { container } = render(<BackgroundSection copy={en} />);

    expect(container.querySelector('section')).toHaveAttribute('id', 'background');
  });

  it('states the education entry in full', () => {
    const { container } = render(<BackgroundSection copy={en} />);

    expect(screen.getByRole('heading', { name: en.education.school })).toBeInTheDocument();
    expect(screen.getByText(en.education.dates)).toBeInTheDocument();
    expect(container).toHaveTextContent(en.education.meta);
    expect(screen.getByText(en.education.detail)).toBeInTheDocument();
  });

  it('lists every skill group with its technologies', () => {
    render(<BackgroundSection copy={en} />);

    en.skills.forEach((group) => {
      // A list of terms and what each covers, and marked up as one.
      const term = screen.getByText(group.label).closest('dt')!;
      const row = term.parentElement as HTMLElement;
      expect(row.parentElement?.tagName).toBe('DL');
      group.items.forEach((item) => {
        expect(within(row).getByText(item).closest('dd')).toBeInTheDocument();
      });
    });
  });
});
