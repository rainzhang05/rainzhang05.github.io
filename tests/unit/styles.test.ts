import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import config from '@/tailwind.config';

const root = resolve(__dirname, '../..');
const css = readFileSync(join(root, 'app/globals.css'), 'utf8');
const HOVER = '@media (hover: hover) and (pointer: fine)';

/** Every TypeScript file of the site itself, as a path from the repo root. */
const sources = ['app', 'components', 'lib'].flatMap((dir) =>
  (readdirSync(join(root, dir), { recursive: true }) as string[])
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => join(dir, file))
);

/** The text of the at-rule block that opens at `from`, braces balanced. */
function blockAt(from: number): string {
  const open = css.indexOf('{', from);
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    else if (css[i] === '}' && (depth -= 1) === 0) return css.slice(open + 1, i);
  }
  throw new Error('unbalanced block');
}

/** Every block in the stylesheet that opens with this at-rule. */
function blocks(atRule: string): string[] {
  const found: string[] = [];
  for (let at = css.indexOf(atRule); at > -1; at = css.indexOf(atRule, at + 1)) {
    found.push(blockAt(at));
  }
  return found;
}

/**
 * A touchscreen has no hover but it does have :hover — it stays on the last
 * thing tapped. So every hover on the site sits behind the same query, the
 * utility classes through Tailwind and the hand-written rules by hand. These
 * keep the two from parting: with one gated and not the other, a class like
 * `hover:no-underline` would stop answering the rule it exists to answer.
 */
describe('hover, only where there is something to hover with', () => {
  it('gates every Tailwind hover: class', () => {
    expect(config.future).toMatchObject({ hoverOnlyWhenSupported: true });
  });

  it('gates every hover rule written by hand', () => {
    const gated = blocks(HOVER).join('\n');
    const ungated = blocks(HOVER).reduce((rest, block) => rest.replace(block, ''), css);

    expect(gated).toContain('a:hover');
    expect(gated).toContain('.theme-option:hover');
    expect(gated).toContain('.dock-item:hover');
    // Comments mention :hover; rules are what must not be left outside.
    expect(ungated.replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(/:hover/);
  });
});

describe('a control small on purpose still takes a finger', () => {
  it('stretches the target to --hit-min, and only for a coarse pointer', () => {
    expect(css).toMatch(/--hit-min:\s*44px;/);

    const coarse = blocks('@media (pointer: coarse)').join('\n');
    expect(coarse).toContain('.hit-y::after');
    expect(coarse).toContain('height: var(--hit-min)');
    // Sideways growth would lay one option of a switch over the next.
    expect(coarse).not.toMatch(/width:\s*var\(--hit-min\)/);
  });
});

describe('forced colours', () => {
  const forced = blocks('@media (forced-colors: active)').join('\n');

  it('redraws the three pieces of state a forced palette would erase', () => {
    expect(forced).toContain('.locale-pill');
    expect(forced).toContain('.theme-pill');
    expect(forced).toContain(".dock-item[data-active='true'] .dock-dot");
    expect(forced).toContain('.toast');
  });

  it('uses system colours only, which are the ones that survive', () => {
    expect(forced.replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(/var\(--|#[0-9a-f]{3,8}\b/i);
  });
});

/**
 * With scripting off nothing can open a row, and a panel's content is the
 * detail the page exists to show. So it is all simply open, as it is on paper,
 * and the controls a script would have answered are not drawn in either place.
 */
describe('where no script runs', () => {
  const noScript = blocks('@media (scripting: none)').join('\n');
  const print = blocks('@media print').join('\n');

  it('opens every panel, the way paper does', () => {
    for (const sheet of [noScript, print]) {
      expect(sheet).toContain('.disclosure-panel');
      expect(sheet).toMatch(/grid-template-rows:\s*1fr/);
      expect(sheet).toMatch(/visibility:\s*visible/);
    }
  });

  it('draws no control that only a script can answer, there or on paper', () => {
    expect(noScript).toMatch(/\.needs-script\s*\{\s*display:\s*none;/);
    expect(print).toMatch(/\.needs-script\s*\{\s*display:\s*none;/);
  });

  it('marks every such control', () => {
    const marked = sources.filter((file) =>
      readFileSync(join(root, file), 'utf8').includes('needs-script')
    );

    expect(marked.sort()).toEqual(
      [
        'components/site/ContactSection.tsx',
        'components/site/DisclosureToggle.tsx',
        'components/site/ExperienceSection.tsx',
        'components/site/Intro.tsx',
        'components/site/SiteHeader.tsx',
        'components/site/ThemeSwitch.tsx',
      ].map((file) => join(...file.split('/')))
    );
  });
});

describe('print', () => {
  it('leaves the viewport-fixed pieces off the paper', () => {
    const print = blocks('@media print').join('\n');

    for (const selector of ['.section-dock', '.toast-region', '#boot']) {
      expect(print).toContain(selector);
    }
    expect(print).toMatch(/display:\s*none\s*!important/);
  });
});

/**
 * app/globals.css is where values live; components name them. A type size, a
 * colour or a duration written into a class string is a value the stylesheet
 * does not know about: it does not follow the theme, the token it should have
 * been cannot be retuned from one place, and nothing says it is there. A
 * length used once by the component that owns it — a pill's padding, a
 * column's minimum — may be written where it is used; these three kinds of
 * value may not.
 */
describe('values stay in the stylesheet', () => {
  /** Every line of the site's source that matches, as "file:line  text". */
  function found(pattern: RegExp, skip: (file: string, line: string) => boolean = () => false) {
    return sources.flatMap((file) =>
      readFileSync(join(root, file), 'utf8')
        .split('\n')
        .map((line, index) => ({ line, at: `${file}:${index + 1}  ${line.trim()}` }))
        .filter(({ line }) => pattern.test(line) && !skip(file, line))
        .map(({ at }) => at)
    );
  }

  it('reads something to scan', () => {
    expect(sources.length).toBeGreaterThan(40);
  });

  it('sets no type size, tracking, leading or family by hand', () => {
    expect(found(/(?<![\w-])(?:text|tracking|leading|font)-\[/)).toEqual([]);
  });

  it('names no colour of its own', () => {
    const utility =
      /(?<![\w-])(?:bg|border|outline|ring|decoration|fill|stroke|shadow|caret|accent|divide|from|via|to|placeholder)-\[/;
    const literal =
      /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|color-mix)\(/;

    expect(found(utility)).toEqual([]);
    // The one place a colour has to be copied out: a meta tag cannot read a
    // custom property (tests/unit/site.test.ts keeps the copy equal). Prose is
    // not scanned for hex, since a sentence may mention anything.
    expect(
      found(
        literal,
        (file, line) =>
          file.startsWith(join('lib', 'content')) ||
          (file === join('lib', 'site.ts') && line.includes('themeColor'))
      )
    ).toEqual([]);
  });

  it('times nothing outside the motion tokens', () => {
    expect(
      found(
        /(?<![\w-])(?:duration|delay)-(?:\d|\[)|(?<![\w-])ease-(?:\[|linear\b|in\b)|(?<![\w-])transition-\[/
      )
    ).toEqual([]);
  });

  it('measures no line in ch, which Safari may read off a font with no 0', () => {
    const inCh = /\d(?:\.\d+)?ch\b/;

    expect(found(inCh)).toEqual([]);
    expect(css.replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(inCh);
  });

  it('points every Tailwind name at a token the stylesheet declares', () => {
    const used = [...JSON.stringify(config.theme).matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]);
    const missing = [...new Set(used)].filter((name) => !css.includes(name + ':'));

    expect(used.length).toBeGreaterThan(60);
    expect(missing).toEqual([]);
  });
});

/**
 * The page stands on two lines from the header to the footer: labels on one,
 * what they label on the other. Every part that draws them takes them from the
 * same two tokens, so none can drift from the rest.
 */
describe('the two lines', () => {
  const parts = ['Intro', 'LabelRow', 'FullPageMessage', 'SiteFooter'];

  it.each(parts)('%s stands on them, by name', (part) => {
    const source = readFileSync(join(root, 'components/site', part + '.tsx'), 'utf8');

    expect(source).toContain('md:grid-cols-lines');
    expect(source).toContain('gap-x-lines');
  });

  it('puts the header’s links on the second', () => {
    const source = readFileSync(join(root, 'components/site/SiteHeader.tsx'), 'utf8');

    expect(source).toContain('gap-x-lines');
    expect(source).toContain('md:w-label');
  });

  it('has no part that measures the column out for itself', () => {
    expect(
      sources.filter((file) => readFileSync(join(root, file), 'utf8').includes('--label-'))
    ).toEqual([]);
  });
});

/**
 * A browser paints a field it has filled in its own blue or yellow, over
 * whatever the page set. The name and the email are what it knows best, so
 * most readers would meet the form that way.
 */
describe('a field the browser filled in', () => {
  it('stays the sheet it was', () => {
    const rule = blocks(':is(input, textarea):autofill')[0];

    expect(rule).toContain('var(--sheet)');
    expect(rule).toContain('-webkit-text-fill-color: var(--ink)');
  });
});

/**
 * The first screen arrives one beat after another. A beat that is declared but
 * not used is a hole in the rhythm: the cascade once ran 1, 2, 3, 5, 6 after a
 * line was removed from the intro, and paused twice as long before the
 * buttons as before anything else.
 */
describe('the entrance cascade', () => {
  it('uses every beat it declares, in order, with none skipped', () => {
    const declared = [...css.matchAll(/\.enter-(\d+)\s*\{/g)].map((m) => Number(m[1]));
    const used = new Set<number>();
    for (const file of sources) {
      for (const match of readFileSync(join(root, file), 'utf8').matchAll(/\benter-(\d+)\b/g)) {
        used.add(Number(match[1]));
      }
    }
    const beats = [...used].sort((a, b) => a - b);

    expect(beats.length).toBeGreaterThan(0);
    expect(beats).toEqual(beats.map((_, index) => index + 1));
    expect(declared).toEqual(beats);
  });
});

/**
 * A font-family list is read left to right, per character, and stops at the
 * first family that has the glyph. next/font's metric-matched fallback is cut
 * from local Arial, which has every Latin glyph, and a generic family has
 * everything: whatever is listed after either is never asked. For a long time
 * the latin-ext file was, and so was every Japanese family the stack named.
 */
describe('the type stack', () => {
  const stack = (name: string) =>
    css.match(new RegExp(name + ':\\s*([^;]+);'))?.[1].replace(/\s+/g, ' ') ?? '';

  it.each(['--font-sans', '--font-sans-jp'])(
    'puts the latin-ext file first in %s and the generic family last',
    (name) => {
      expect(stack(name)).toMatch(/^var\(--font-albert-ext\), var\(--font-albert\), /);
      expect(stack(name)).toMatch(/, sans-serif$/);
      expect(stack(name).match(/sans-serif/g)).toHaveLength(1);
    }
  );

  it('sets Japanese in the pinned Hiragino family before the system gets a say', () => {
    const japanese = stack('--font-sans-jp');
    const pinned = japanese.indexOf("'Hiragino Sans Pinned'");

    expect(pinned).toBeGreaterThan(japanese.indexOf('var(--font-albert)'));
    expect(pinned).toBeLessThan(japanese.indexOf('system-ui'));
    // English has no use for it, and must not start asking the system for it.
    expect(stack('--font-sans')).not.toContain('Hiragino');
  });

  it('pins the three weights the site sets, each ending on a face every Apple device has', () => {
    const faces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)]
      .map((match) => match[1])
      .filter((body) => body.includes("'Hiragino Sans Pinned'"))
      .map((body) => ({
        weight: body.match(/font-weight:\s*(\d+)/)?.[1],
        sources: [...body.matchAll(/local\('([^']+)'\)/g)].map((m) => m[1]),
      }));

    expect(faces.map((face) => face.weight)).toEqual(['400', '500', '600']);
    for (const face of faces) {
      // A face that cannot load sends its text to the next family, not to a
      // neighbouring weight, so the last word has to be one that always can.
      expect(face.sources.at(-1), face.weight).toMatch(/W[36]$/);
      // Nothing is ever fetched for Japanese.
      expect(face.sources.length).toBeGreaterThan(0);
    }
    expect(faces.map((face) => face.sources[0])).toEqual([
      'HiraginoSans-W3',
      'HiraginoSans-W4',
      'HiraginoSans-W5',
    ]);
  });

  it('leaves the generic families to the stack, not to next/font', () => {
    const fonts = readFileSync(join(root, 'app/fonts.ts'), 'utf8');

    // A `fallback` list is written into --font-albert, ahead of everything
    // that follows it in the stack.
    expect(fonts).not.toMatch(/^\s*fallback:/m);
  });
});
