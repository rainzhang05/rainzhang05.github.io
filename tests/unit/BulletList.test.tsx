import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BulletList } from '@/components/ui/BulletList';

describe('BulletList', () => {
  it('lists every item, in the order given', () => {
    render(<BulletList items={['Planned it', 'Built it', 'Ran it']} />);

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Planned it',
      'Built it',
      'Ran it',
    ]);
  });

  it('keeps its own treatment beside whatever the caller adds', () => {
    render(<BulletList items={['One']} className="mt-2.5" />);

    const list = screen.getByRole('list');
    expect(list).toHaveClass('list-disc', 'mt-2.5');
  });

  it('adds no stray class when the caller adds none', () => {
    render(<BulletList items={['One']} />);

    expect(screen.getByRole('list').className).not.toMatch(/\s$/);
  });
});
