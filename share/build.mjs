/*
 * Prints public/og.png, the card a link to this site is shown with, from
 * share/card.html.
 *
 *   npm run card
 *
 * Chromium draws it, as it prints the resume and the favicon, from the site's
 * own stylesheet: change a colour in app/globals.css and the next card has it.
 */
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = 'public/og.png';

/** What Open Graph and Twitter both ask for, and what the metadata declares. */
const SIZE = { width: 1200, height: 630 };

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: SIZE,
  deviceScaleFactor: 1,
  colorScheme: 'light',
  // The stylesheet's entrance and transitions have no place in a still.
  reducedMotion: 'reduce',
});

const missing = [];
page.on('requestfailed', (request) => missing.push(request.url()));
await page.goto(pathToFileURL(resolve(root, 'share/card.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
if (missing.length > 0) throw new Error('the card could not load ' + missing.join(', '));

const png = await page.screenshot({ clip: { x: 0, y: 0, ...SIZE } });
await browser.close();

await writeFile(resolve(root, out), png);
console.log(`${out} (${png.length} bytes)`);
