import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { en } from '@/lib/content';
import { site } from '@/lib/site';

/**
 * public/og.png is a picture, so nothing can check what it says. What can be
 * checked is the page it is printed from: the last card said "Software
 * engineer" for months after the site had stopped saying it.
 */
const root = join(__dirname, '..', '..');
const html = readFileSync(join(root, 'share/card.html'), 'utf8');
const doc = new DOMParser().parseFromString(html, 'text/html');
const body = doc.body.textContent!.replace(/\s+/g, ' ');

describe('the share card', () => {
  it('gives the name, and who and where, as the first screen does', () => {
    const [role, , place] = en.intro.eyebrow.split(' · ');

    expect(doc.querySelector('h1')).toHaveTextContent(`${site.name}.`);
    expect(body).toContain(role);
    // The city and the province; a card has no room for the country.
    expect(place.startsWith(body.match(/Vancouver, BC/)![0])).toBe(true);
    expect(body).toContain(new URL(site.url).host);
  });

  it('draws the authenticator as its tile does, word for word', () => {
    const { diagram } = en.projects.find((p) => p.id === 'work-authenticator')!;
    const steps = [...doc.querySelectorAll('li')].map((li) => [
      li.querySelector('b')!.textContent,
      li.querySelector('span')!.textContent,
    ]);

    expect(steps).toEqual(diagram!.map(({ part, note }) => [part, note]));
  });

  it('shows a picture the site has', () => {
    const src = doc.querySelector('img')!.getAttribute('src')!;

    expect(existsSync(join(root, 'share', src))).toBe(true);
    expect(en.projects.some((p) => p.image && src.endsWith(p.image.src))).toBe(true);
  });

  it('takes its colours from the stylesheet and brings none of its own', () => {
    expect(html).toContain('href="../app/globals.css"');
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b(?![^<]*>)/i);
  });
});
