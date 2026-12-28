import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Headline } from '@/components/ui/Headline';
import { en, ja } from '@/lib/content';

describe('Headline', () => {
  it.each([
    ['English', en.intro.heading, '.'],
    ['Japanese', ja.intro.heading, '。'],
  ])('ends on the sage full stop of the favicon in %s', (_language, heading, stop) => {
    render(<Headline>{heading}</Headline>);

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent).toBe(heading);
    expect(h1.lastElementChild).toHaveTextContent(stop);
    expect(h1.lastElementChild).toHaveClass('text-sage');
  });

  it('leaves a line that ends on anything else alone', () => {
    render(<Headline>Rain Zhang</Headline>);

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Rain Zhang');
    expect(h1.childElementCount).toBe(0);
  });
});
