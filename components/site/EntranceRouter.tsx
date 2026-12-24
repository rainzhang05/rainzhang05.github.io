'use client';

import { useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { entranceFor } from '@/lib/entrance';
import { useBeforePaint } from '@/lib/useBeforePaint';

/**
 * The address a Back or Forward step is on its way to. Listened for here, once,
 * rather than in an effect: the router can commit from inside its own popstate
 * listener, so this one has to be registered first. The router ignores an
 * entry with no state.
 */
let steppedTo: string | null = null;
/** The router's own history state for each page it has shown, by path. */
const states = new Map<string, unknown>();
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', (event) => {
    steppedTo = event.state === null ? null : window.location.href;
  });
}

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
 * A followed link also moves focus into the section it named: the router
 * leaves focus on the body, and in Safari and Firefox the next Tab from there
 * goes back to the top of the page. Back and Forward move none, because they
 * can restore a scroll position far from the section in the address.
 *
 * Nothing after the attribute needs JavaScript: the arrival is a CSS animation
 * with `animation-fill-mode: both`, so it finishes on its own whatever happens
 * to the bundle.
 */
export function EntranceRouter() {
  const router = useRouter();
  const pathname = usePathname();
  const shown = useRef(pathname);

  // A plain in-page link leaves an entry with no state, and the router ignores
  // a step onto one: from the other page, only the address would change. The
  // step is announced again with the state that page had, or, if this document
  // has not shown it yet, taken as a navigation. Next does not document that it
  // restores from the event's state; nav.spec.ts fails if it stops.
  useBeforePaint(() => {
    const step = (event: PopStateEvent) => {
      const path = window.location.pathname;
      if (event.state !== null || path === shown.current) return;
      const state = states.get(path);
      if (state) window.dispatchEvent(new PopStateEvent('popstate', { state }));
      else router.replace(window.location.href);
    };
    window.addEventListener('popstate', step);
    return () => window.removeEventListener('popstate', step);
  }, [router]);

  useBeforePaint(() => {
    const entrance = entranceFor(pathname, window.location.hash);
    document.documentElement.dataset.entrance = entrance;

    const followed = pathname !== shown.current && window.location.href !== steppedTo;
    shown.current = pathname;
    steppedTo = null;
    states.set(window.location.pathname, window.history.state);
    if (followed && entrance !== 'intro') {
      document.getElementById(entrance)?.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}
