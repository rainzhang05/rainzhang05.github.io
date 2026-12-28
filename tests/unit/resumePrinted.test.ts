import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * The PDFs in public/ are printed from resume/ by `npm run resume`, which
 * records what it printed from and what it wrote in resume/printed.json. This
 * recomputes both with the same recipe as resume/build.mjs, so rewording the
 * source without reprinting, or replacing a PDF by hand, fails here. Printing
 * itself needs a browser and, for the Japanese face, a Mac, so it is not done in
 * a test.
 */

const read = (file: string) => readFileSync(resolve(process.cwd(), file));
const sha256 = (...parts: Buffer[]) =>
  parts.reduce((hash, part) => hash.update(part), createHash('sha256')).digest('hex');

// The order is the recipe: it matches `record` in resume/build.mjs.
const FONTS = [
  'app/fonts/AlbertSans-Upright-latin.woff2',
  'app/fonts/AlbertSans-Upright-latin-ext.woff2',
];
const PDF = { en: 'public/rain-zhang-resume.pdf', ja: 'public/rain-zhang-resume-ja.pdf' };

const printed: Record<string, { inputs: string; pdf: string }> = JSON.parse(
  read('resume/printed.json').toString('utf8')
);

describe.each(['en', 'ja'] as const)('the %s resume PDF', (locale) => {
  const pdf = read(PDF[locale]);

  it('was printed from the source as it stands', () => {
    const inputs = sha256(
      ...['resume/resume.css', `resume/resume.${locale}.html`, ...FONTS].map(read)
    );
    expect(
      inputs,
      `resume/ has changed since ${PDF[locale]} was printed: run \`npm run resume\``
    ).toBe(printed[locale]?.inputs);
    expect(
      sha256(pdf),
      `${PDF[locale]} is not the file \`npm run resume\` printed: run it again`
    ).toBe(printed[locale]?.pdf);
  });

  // PDF 1.4 keeps its page objects uncompressed, so they can be counted in the
  // bytes. A file this cannot read finds no page and fails rather than passes.
  it('holds exactly one page', () => {
    const text = pdf.toString('latin1');
    expect(text.startsWith('%PDF-1.4'), `${PDF[locale]} is not a PDF 1.4 file`).toBe(true);
    const pages = text.match(/\/Type\s*\/Page(?![A-Za-z])/g) ?? [];
    const counts = [...text.matchAll(/\/Count\s+(\d+)/g)].map((m) => m[1]);
    const message = `${PDF[locale]} is not one page: shorten resume/resume.${locale}.html and run \`npm run resume\``;
    expect(pages, message).toHaveLength(1);
    expect(counts, message).toEqual(['1']);
  });
});
