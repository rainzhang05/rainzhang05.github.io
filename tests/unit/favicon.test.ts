import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const app = (file: string) => resolve(__dirname, '../../app', file);
const svg = readFileSync(app('icon.svg'), 'utf8');
const css = readFileSync(app('globals.css'), 'utf8');

/** A colour token's values in order: light, then the two dark blocks. */
const token = (name: string) =>
  [...css.matchAll(new RegExp(`--${name}:\\s*(#[0-9a-f]{6});`, 'gi'))].map((m) => m[1]);

const PARTS = ['paper', 'ink', 'sage'] as const;

/**
 * globals.css is the only file with raw values, and the favicon has to carry
 * some anyway: an image in a tab cannot read a custom property. So, as with
 * site.themeColor, these keep the copy honest — on both grounds, because the
 * SVG repaints itself for a dark tab strip.
 */
describe('app/icon.svg', () => {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  const style = doc.querySelector('style')?.textContent ?? '';
  const shapes = [...doc.querySelectorAll('rect, path, circle')];

  it('is drawn in the palette’s own paper, ink and sage', () => {
    for (const part of PARTS) {
      const [light] = token(part);
      expect(light, `--${part}`).toBeDefined();
      expect(doc.querySelector('.' + part)?.getAttribute('fill'), part).toBe(light);
    }
  });

  it('repaints all three for a dark tab strip', () => {
    expect(style).toContain('@media (prefers-color-scheme: dark)');

    for (const part of PARTS) {
      const [, dark, explicit] = token(part);
      expect(dark, `--${part}`).toBeDefined();
      expect(explicit).toBe(dark);
      expect(style.match(new RegExp(`\\.${part}\\s*{\\s*fill:\\s*(#[0-9a-f]{6})`, 'i'))?.[1]).toBe(
        dark
      );
    }
  });

  it('carries no colour from outside the palette', () => {
    const palette = PARTS.flatMap((part) => token(part));
    const used = svg.match(/#[0-9a-f]{3,8}\b/gi) ?? [];

    expect(used).toHaveLength(6);
    expect(used.filter((colour) => !palette.includes(colour))).toEqual([]);
  });

  it('is still the mark with its <style> block stripped', () => {
    // A fill that lives only in CSS is black to anything that drops the block,
    // which is how mnt-realty.svg once lost its blue. Here the attributes are
    // the light ground and the block only ever adds the dark one.
    expect(shapes).toHaveLength(3);
    expect(shapes.every((shape) => shape.hasAttribute('fill'))).toBe(true);
  });
});

/** Printed from the SVG by `npm run icon`; these are the two things a reprint must keep. */
describe('the favicon’s rasters', () => {
  it('lists 16px first in favicon.ico, which is the size Next writes on the link', () => {
    const ico = readFileSync(app('favicon.ico'));
    const count = ico.readUInt16LE(4);
    const sizes = Array.from({ length: count }, (_, index) => ico.readUInt8(6 + 16 * index));

    expect(ico.readUInt16LE(2)).toBe(1);
    expect(sizes).toEqual([16, 32, 48]);
  });

  it('keeps the home-screen icon square, 180px and opaque', () => {
    const png = readFileSync(app('apple-icon.png'));
    const colourType = png.readUInt8(25);

    expect(png.subarray(1, 4).toString('latin1')).toBe('PNG');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180]);
    // No alpha channel and no transparent palette entry: iOS paints a
    // transparent pixel black.
    expect([4, 6]).not.toContain(colourType);
    expect(png.includes('tRNS')).toBe(false);
  });
});
