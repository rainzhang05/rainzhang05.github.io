import { describe, expect, it } from 'vitest';
import { bootFlag, bootScript, entranceSections } from '@/lib/boot';
import { en } from '@/lib/content';
import { entranceFor, entranceFromHash } from '@/lib/entrance';
import { sectionLinks } from '@/lib/sectionLinks';
import { localeHome } from '@/lib/site';

/**
 * Which section arrives. The resume page links at every section of the home
 * page, so this is what decides whether the reader watches the first screen's
 * cascade or the one thing they actually asked for.
 */
describe('entranceFromHash', () => {
  it('names the section a link arrives at', () => {
    expect(entranceFromHash('#experience')).toBe('experience');
    expect(entranceFromHash('#work')).toBe('work');
    expect(entranceFromHash('#background')).toBe('background');
    expect(entranceFromHash('#contact')).toBe('contact');
  });

  it('treats the document top as the first screen', () => {
    // "#top" is where the wordmark and "Back to top" go: it is the page, not a
    // section, and arriving there is arriving at the intro.
    expect(entranceFromHash('#top')).toBe('intro');
    expect(entranceFromHash('')).toBe('intro');
    expect(entranceFromHash('#')).toBe('intro');
  });

  it('falls back to the first screen for a hash that is not a section', () => {
    expect(entranceFromHash('#intro')).toBe('intro');
    expect(entranceFromHash('#main')).toBe('intro');
    expect(entranceFromHash('#nonsense')).toBe('intro');
  });
});

describe('entranceFor', () => {
  it('reads the hash on either home page', () => {
    expect(entranceFor(localeHome.en, '#work')).toBe('work');
    expect(entranceFor(localeHome.ja, '#work')).toBe('work');
  });

  it('clears itself off the home page, so a stale value cannot silence the resume', () => {
    expect(entranceFor('/resume', '#work')).toBe('intro');
    expect(entranceFor('/ja/resume', '#contact')).toBe('intro');
  });
});

/**
 * Two things decide what arrives: the inline script, before the page is
 * parsed, and the router, on every navigation after. They read one list, and
 * that list has to be the sections the page actually has.
 */
describe('the sections a link can arrive at', () => {
  it("are the page's own sections, without the first screen", () => {
    const ids = sectionLinks(en)
      .map((link) => link.id)
      .filter((id) => id !== 'intro');

    expect([...entranceSections]).toEqual(ids);
  });

  it('mean the same to the inline script as to the router', () => {
    const root = document.documentElement;
    // A session that has already booted: the script still names what arrived,
    // but raises no sheet and leaves no timer running behind this test.
    window.sessionStorage.setItem(bootFlag, '1');

    for (const hash of ['', '#top', '#nonsense', ...entranceSections.map((id) => '#' + id)]) {
      window.location.hash = hash;
      new Function(bootScript)();
      expect(root.dataset.entrance, hash).toBe(entranceFromHash(hash));
    }

    window.location.hash = '';
    window.sessionStorage.removeItem(bootFlag);
    root.removeAttribute('data-boot');
    delete root.dataset.entrance;
  });
});
