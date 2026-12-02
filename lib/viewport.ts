import type { Viewport } from 'next';
import { site } from '@/lib/site';

/**
 * Two grounds, ivory and charcoal, and System — the device's own preference —
 * picks between them unless the reader has chosen (see lib/theme.ts). The
 * theme-color pair follows the same preference; an explicit choice repoints
 * both once the page is hydrated. Exporting `viewport` replaces Next's
 * default, so width and scale are restated here; pinch-zoom is deliberately
 * left alone.
 *
 * One object for both documents that can export one — the locale layout, and
 * the 404 that stands outside it — so the browser's own chrome is the same
 * colour whichever is being drawn. The last-resort error page cannot: it is a
 * client component, and a viewport is a server export.
 */
export const siteViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: site.themeColor.light },
    { media: '(prefers-color-scheme: dark)', color: site.themeColor.dark },
  ],
  colorScheme: 'light dark',
};
