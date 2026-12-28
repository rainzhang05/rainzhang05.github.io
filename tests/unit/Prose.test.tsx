import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Prose } from '@/components/ui/Prose';

const draw = (text: string) =>
  render(
    <p>
      <Prose>{text}</Prose>
    </p>
  ).container.firstElementChild!;

describe('Prose', () => {
  it('changes no character of the copy', () => {
    const text = 'It supports ES256 and ML-DSA-44, -65 and -87, and ML-DSA in general.';

    expect(draw(text).textContent).toBe(text);
  });

  it('holds together a name a browser would break at its hyphen', () => {
    const names = [...draw('Added ML-DSA-44 to a fork, so ML-DSA works.').children];

    expect(names.map((name) => name.textContent)).toEqual(['ML-DSA-44', 'ML-DSA']);
    for (const name of names) expect(name).toHaveClass('whitespace-nowrap');
  });

  it('does the same for the subject of half the page', () => {
    const [name] = draw('Test post-quantum credentials.').children;

    expect(name).toHaveTextContent('post-quantum');
    expect(name).toHaveClass('whitespace-nowrap');
  });

  it('adds nothing to copy that needs nothing', () => {
    expect(draw('A trip planner.').childElementCount).toBe(0);
  });
});
