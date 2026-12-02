'use client';

import { usePathname } from 'next/navigation';
import { entranceFor } from '@/lib/entrance';
import { useBeforePaint } from '@/lib/useBeforePaint';

/**
 * Keeps `data-entrance` on <html> right across client navigations. Renders
 * nothing.
 *
 * It is the same element and the same idea as `data-boot`, and it is set first
 * by the same inline script, which runs before any content is parsed. That is
 * what keeps a deep link from being seen before it arrives: the server cannot
 * know the fragment, so a React prop would render the settled page, paint it,
 * and only then hide it to animate it in.
 *
 * What is left for React is navigation. This runs before paint, so the section
 * is decided in the frame it is committed, and it is mounted in the shared
 * layout so that leaving the home page for the resume clears the attribute
 * behind it — otherwise a stale value would suppress the resume page's own
 * entrance.
 *
 * Nothing after the attribute needs JavaScript: the arrival is a CSS animation
 * with `animation-fill-mode: both`, so it finishes on its own whatever happens
 * to the bundle.
 */
export function EntranceRouter() {
  const pathname = usePathname();

  useBeforePaint(() => {
    document.documentElement.dataset.entrance = entranceFor(pathname, window.location.hash);
  }, [pathname]);

  return null;
}
