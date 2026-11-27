/*
 * Prints the two rasters of app/icon.svg: app/favicon.ico and app/apple-icon.png.
 *
 * icon.svg is the mark, and the only one of the three drawn by hand. Edit it
 * there and run this; the rasters are never touched directly.
 *
 *   node icon/build.mjs
 *
 * Chromium draws them, as it prints the resume, so the pixels are the ones a
 * browser would have made of the SVG itself.
 *
 * Both rasters are the light ground. The SVG carries the dark palette too and
 * picks by the browser's own colour scheme; a raster cannot ask, so it is
 * drawn on the ground the palette starts from.
 */
import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * favicon.ico's entries, for whatever cannot draw an SVG. 16 goes first: Next
 * reads the first entry for the `sizes` it writes on the link, and a browser
 * that can draw the SVG prefers it over an icon that only claims 16px.
 */
const ICO_SIZES = [16, 32, 48];

/**
 * The home-screen icon. iOS cuts its own corners and paints a transparent
 * pixel black, so this one is square and opaque: the tile laid on a full sheet
 * of its own paper, where its corners disappear.
 *
 * The mark is drawn at 160 of the 180, because a home screen gives it the
 * margin a tab cannot. 160 and not a rounder fraction: it is 2.5px to the
 * SVG's unit, and the stem, the cap line, the baseline and the dot all sit on
 * even units, so each of them lands on a whole pixel.
 */
const APPLE = { size: 180, mark: 160 };

async function draw(page, svg, { size, mark = size, ground }) {
  const inset = (size - mark) / 2;
  const src = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');

  await page.setViewportSize({ width: size, height: size });
  // color-scheme: light is what holds the SVG to its light palette. Without it
  // an embedded image follows the machine this happens to be run on.
  await page.setContent(
    `<!doctype html><html style="color-scheme:light"><body style="margin:0;background:${ground ?? 'transparent'}">` +
      `<img src="${src}" width="${mark}" height="${mark}" style="display:block;margin:${inset}px"></body></html>`,
    { waitUntil: 'load' }
  );
  return page.screenshot({
    clip: { x: 0, y: 0, width: size, height: size },
    omitBackground: !ground,
  });
}

/** An .ico whose entries are PNGs, which is all one has needed to be since Vista. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2); // an icon, not a cursor
  header.writeUInt16LE(images.length, 4);

  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(size, entry); // width
    header.writeUInt8(size, entry + 1); // height
    header.writeUInt16LE(1, entry + 4); // colour planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });

  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const svg = await readFile(resolve(root, 'app/icon.svg'), 'utf8');

// The tile's own fill, so the home-screen icon's ground can never be a
// different ivory from the tile lying on it.
const paper = svg.match(/<rect[^>]*\bfill="(#[0-9a-f]{6})"/i)?.[1];
if (!paper) throw new Error('app/icon.svg has no <rect> with a fill to take the ground from');

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1, colorScheme: 'light' });

const images = [];
for (const size of ICO_SIZES) images.push({ size, png: await draw(page, svg, { size }) });
const apple = await draw(page, svg, { ...APPLE, ground: paper });

await browser.close();

for (const [file, bytes] of [
  ['app/favicon.ico', ico(images)],
  ['app/apple-icon.png', apple],
]) {
  await writeFile(resolve(root, file), bytes);
  console.log(`${file} (${bytes.length} bytes)`);
}
