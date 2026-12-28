import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { DotLine } from '@/components/ui/DotLine';

const line = 'FEITIAN Technologies · International Department · Beijing, China';

const draw = (text: string, column?: boolean) => {
  const { container } = render(
    <p>
      <DotLine column={column}>{text}</DotLine>
    </p>
  );
  const clip = container.querySelector('p')!.firstElementChild!;
  const run = clip.firstElementChild!;
  return { container, clip, run, facts: [...run.children] };
};

const dot = (fact: Element) => fact.querySelector('[aria-hidden="true"]');

describe('DotLine', () => {
  it('says what it was given, dots and all', () => {
    expect(draw(line).container).toHaveTextContent(line);
  });

  it('may break between two facts and nowhere else', () => {
    const { facts } = draw(line);

    expect(facts).toHaveLength(3);
    for (const fact of facts) expect(fact).toHaveClass('inline-block');
  });

  it('hangs each dot in the space before its fact, and gives the first fact none', () => {
    const { facts } = draw(line);

    expect(dot(facts[0])).toBeNull();
    for (const fact of facts.slice(1)) {
      expect(dot(fact)).toHaveTextContent('·');
      expect(fact.firstElementChild).toBe(dot(fact));
      expect(dot(fact)).toHaveClass('-ml-dot', 'w-dot');
    }
    for (const fact of facts) expect(fact).toHaveClass('pl-dot');
  });

  it('cuts that space off at the edge, so a line never opens or ends on a dot', () => {
    const { clip, run } = draw(line);

    expect(clip).toHaveClass('overflow-x-clip');
    expect(run).toHaveClass('-ml-dot');
    // Four pixels of slack for the focus ring of a link that opens a line.
    expect(clip).toHaveClass('-mx-1', 'px-1');
  });

  it('gives each fact a line of its own in the label column, and drops the dots there', () => {
    const { run, facts } = draw('Full-Stack Developer · Vancouver', true);

    expect(run).toHaveClass('md:ml-0');
    for (const fact of facts) expect(fact).toHaveClass('md:block', 'md:pl-0');
    expect(dot(facts[1])).toHaveClass('md:hidden');
  });

  it('takes parts that are already elements', () => {
    const { container } = render(
      <DotLine>
        {[
          'Python',
          <a key="a" href="#x">
            site
          </a>,
        ]}
      </DotLine>
    );

    expect(container).toHaveTextContent('Python · site');
    expect(container.querySelector('a')).toHaveAttribute('href', '#x');
  });
});
