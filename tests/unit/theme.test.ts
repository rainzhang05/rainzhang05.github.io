import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { site } from '@/lib/site';
import { chooseTheme, readTheme, showTheme, themeKey, themeScript } from '@/lib/theme';

const root = document.documentElement;

function runScript() {
  // The inline script is a string for <script>; this is the browser running it.
  new Function(themeScript)();
}

function addThemeColorMetas() {
  for (const scheme of ['light', 'dark'] as const) {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.media = `(prefers-color-scheme: ${scheme})`;
    meta.content = site.themeColor[scheme];
    document.head.appendChild(meta);
  }
}

const metaContents = () =>
  [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')].map(
    (meta) => meta.content
  );

beforeEach(() => {
  window.localStorage.clear();
  root.removeAttribute('data-theme');
});

afterEach(() => {
  vi.restoreAllMocks();
  document.head.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.remove());
  window.localStorage.clear();
  root.removeAttribute('data-theme');
});

describe('themeScript', () => {
  it('puts a stored Dark on <html> before the page is parsed', () => {
    window.localStorage.setItem(themeKey, 'dark');
    runScript();

    expect(root.getAttribute('data-theme')).toBe('dark');
  });

  it('puts a stored Light there too, so it wins over a dark device', () => {
    window.localStorage.setItem(themeKey, 'light');
    runScript();

    expect(root.getAttribute('data-theme')).toBe('light');
  });

  it('leaves System as no attribute at all', () => {
    runScript();

    expect(root.hasAttribute('data-theme')).toBe(false);
  });

  it('ignores a value it does not recognise', () => {
    window.localStorage.setItem(themeKey, 'sepia');
    runScript();

    expect(root.hasAttribute('data-theme')).toBe(false);
  });

  it('never throws when storage is denied — it runs before the page exists', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });

    expect(runScript).not.toThrow();
    expect(root.hasAttribute('data-theme')).toBe(false);
  });

  it('reads the same key the switch writes', () => {
    expect(themeScript).toContain(JSON.stringify(themeKey));
  });
});

describe('readTheme', () => {
  it('is System when nothing is stored, the value is unknown, or storage is denied', () => {
    expect(readTheme()).toBe('system');

    window.localStorage.setItem(themeKey, 'sepia');
    expect(readTheme()).toBe('system');

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(readTheme()).toBe('system');
  });

  it('returns an explicit choice', () => {
    window.localStorage.setItem(themeKey, 'dark');
    expect(readTheme()).toBe('dark');
  });
});

describe('showTheme', () => {
  it('sets an explicit choice and clears it for System', () => {
    showTheme('dark');
    expect(root.getAttribute('data-theme')).toBe('dark');

    showTheme('system');
    expect(root.hasAttribute('data-theme')).toBe(false);
  });

  it('points both theme-color metas at an explicit choice, and back at their own for System', () => {
    addThemeColorMetas();

    showTheme('light');
    expect(metaContents()).toEqual([site.themeColor.light, site.themeColor.light]);

    showTheme('dark');
    expect(metaContents()).toEqual([site.themeColor.dark, site.themeColor.dark]);

    showTheme('system');
    expect(metaContents()).toEqual([site.themeColor.light, site.themeColor.dark]);
  });

  it('does not remember anything', () => {
    showTheme('dark');
    expect(window.localStorage.getItem(themeKey)).toBeNull();
  });
});

describe('chooseTheme', () => {
  it('remembers Light and Dark, and forgets for System', () => {
    chooseTheme('dark');
    expect(window.localStorage.getItem(themeKey)).toBe('dark');
    expect(root.getAttribute('data-theme')).toBe('dark');

    chooseTheme('system');
    expect(window.localStorage.getItem(themeKey)).toBeNull();
    expect(root.hasAttribute('data-theme')).toBe(false);
  });

  it('withdraws transitions for the swap and gives them back after', () => {
    const seen: (string | null)[] = [];
    const set = root.setAttribute.bind(root);
    vi.spyOn(root, 'setAttribute').mockImplementation((name, value) => {
      if (name === 'data-theme') seen.push(root.getAttribute('data-theme-switching'));
      set(name, value);
    });

    chooseTheme('light');

    expect(seen).toEqual(['']);
    expect(root.hasAttribute('data-theme-switching')).toBe(false);
  });

  it('still repaints when storage is denied', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('denied');
    });

    expect(() => chooseTheme('dark')).not.toThrow();
    expect(root.getAttribute('data-theme')).toBe('dark');
  });
});

/**
 * The dark palette is written twice in globals.css — once for System, once
 * for an explicit Dark — because CSS cannot share one block between a media
 * query and a selector. These keep the two copies one palette.
 */
describe('the dark palette in app/globals.css', () => {
  const css = readFileSync(resolve(__dirname, '../../app/globals.css'), 'utf8');

  function block(selector: string) {
    const start = css.indexOf(selector + ' {');
    expect(start, `${selector} is missing`).toBeGreaterThan(-1);
    const open = css.indexOf('{', start);
    return css.slice(open + 1, css.indexOf('}', open)).trim();
  }

  const names = (body: string) => [...body.matchAll(/(--[\w-]+):/g)].map((m) => m[1]);

  const system = block(":root:not([data-theme='light'])");
  const explicit = block(":root[data-theme='dark']");

  it('is the same in both places', () => {
    expect(explicit).toBe(system);
  });

  it('gives every colour token a dark value', () => {
    const light = css.slice(css.indexOf(':root {'), css.indexOf('/* Type'));
    const missing = names(light).filter((name) => !names(system).includes(name));

    expect(names(light)).toContain('--paper');
    expect(missing).toEqual([]);
  });

  it('carries both shadows and tells the browser the ground is dark', () => {
    expect(names(system)).toContain('--shadow-toast');
    expect(names(system)).toContain('--shadow-sheet');
    expect(system).toMatch(/color-scheme:\s*dark;/);
  });

  it('only ever applies to a screen, so a printed page stays on ivory', () => {
    expect(css).toContain(
      "@media screen and (prefers-color-scheme: dark) {\n  :root:not([data-theme='light'])"
    );
    expect(css).toContain("@media screen {\n  :root[data-theme='dark']");
  });
});

/**
 * A reader can ask their system for more contrast, and the quiet palette gives
 * it to them. Measured, not listed: the point of the block is the ratios.
 */
describe('the palette for a reader who asked for more contrast', () => {
  const css = readFileSync(resolve(__dirname, '../../app/globals.css'), 'utf8');
  const MORE = '@media screen and (prefers-contrast: more)';

  function values(selector: string, from = 0): Record<string, string> {
    const start = css.indexOf(selector + ' {', from);
    expect(start, `${selector} is missing`).toBeGreaterThan(-1);
    const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
    return Object.fromEntries(
      [...body.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6});/g)].map((match) => [match[1], match[2]])
    );
  }

  const luminance = (hex: string) =>
    [1, 3, 5]
      .map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a: string, b: string) => {
    const [dim, bright] = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (bright + 0.05) / (dim + 0.05);
  };

  const more = css.indexOf(MORE);
  const grounds = {
    light: [values(':root'), values(':root', more)],
    dark: [values(":root[data-theme='dark']"), values(":root[data-theme='dark']", more)],
  };

  it.each(Object.entries(grounds))('takes text past 7:1 and lines past 3:1 on %s', (_, pair) => {
    const [base, raised] = pair;

    expect(Object.keys(raised).filter((name) => !(name in base))).toEqual([]);
    for (const [name, value] of Object.entries(raised)) {
      const least = name.startsWith('--rule') ? 3 : 7;
      for (const ground of ['--paper', '--sheet']) {
        expect(contrast(value, base[ground]), `${name} on ${ground}`).toBeGreaterThanOrEqual(least);
      }
    }
  });

  it('gives System and an explicit Dark the same values', () => {
    expect(values(":root:not([data-theme='light'])", more)).toEqual(grounds.dark[1]);
  });
});
