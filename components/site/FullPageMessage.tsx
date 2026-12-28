import type { ReactNode } from 'react';
import { Headline } from '@/components/ui/Headline';

/**
 * A whole screen given to one message: the 404, and the two error pages. They
 * are the only pages with no header and no footer, because none of them can
 * count on the tree those live in — so each is a label, a heading, a sentence
 * and the way back, set on the same container, in the same type and at the
 * same intervals as the first screen of the site.
 *
 * `dvh`, not `vh`: on a phone 100vh is the height with the browser's toolbar
 * away, so the message sat below the middle and the page scrolled.
 */
export function FullPageMessage({
  label,
  heading,
  body,
  children,
}: {
  label: string;
  heading: string;
  body: string;
  /** The way out: a link home, and on an error a button to try again. */
  children: ReactNode;
}) {
  return (
    <main className="mx-auto box-border flex min-h-dvh w-full max-w-container flex-col justify-center px-gutter-mobile sm:px-gutter">
      <div className="grid gap-x-lines gap-y-5 md:grid-cols-lines md:items-baseline">
        <p className="m-0 text-body-14 leading-6 text-ink-3">{label}</p>
        <div className="min-w-0">
          <Headline className="max-w-measure">{heading}</Headline>
          <p className="mt-6 max-w-measure text-body-lg text-ink-2">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-body-15">
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
