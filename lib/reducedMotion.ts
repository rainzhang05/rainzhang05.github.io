const QUERY = '(prefers-reduced-motion: reduce)';

/**
 * True when the visitor has asked for reduced motion.
 *
 * The stylesheet answers that request by itself for everything it animates
 * (see the reduced-motion block at the foot of app/globals.css). This is for
 * the few places a script is about to move something and has to ask first: the
 * two scroll nudges, the dock's lens, and how long the boot sheet may wait.
 * Read at the moment of use rather than subscribed to, so a preference changed
 * while the page is open is honoured by the next thing that moves.
 */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(QUERY).matches;
}
