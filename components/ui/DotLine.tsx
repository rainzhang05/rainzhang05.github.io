import type { ReactNode } from 'react';

/**
 * Facts in a row with middle dots between them — "MNT Realty · Vancouver, BC,
 * Canada" — that only ever breaks from one fact to the next, and leaves no dot
 * behind when it does.
 *
 * Each fact is a block the line cannot split unless it is wider than the line
 * by itself, and its dot hangs in the space before it. The whole run is pulled
 * left by that space and cut off at its edge, so a fact that opens a line has
 * its dot outside the cut, and one in the middle of a line has it inside. The
 * edge stands 4px out, which is what a focus ring on a link needs.
 *
 * `column` is for the first screen's label: from 768px, where it stands in the
 * label column, the same facts are set one to a line and the dots go.
 */
export function DotLine({
  children,
  column = false,
}: {
  children: string | readonly ReactNode[];
  column?: boolean;
}) {
  const parts = typeof children === 'string' ? children.split(' · ') : children;

  return (
    <span className="-mx-1 block overflow-x-clip px-1">
      <span className={'-ml-dot block' + (column ? ' md:ml-0' : '')}>
        {parts.map((part, index) => (
          <span
            key={index}
            className={'inline-block pl-dot' + (column ? ' md:block md:break-keep md:pl-0' : '')}
          >
            {index > 0 ? (
              <span
                aria-hidden="true"
                className={'-ml-dot inline-block w-dot text-center' + (column ? ' md:hidden' : '')}
              >
                {'\u00a0·\u00a0'}
              </span>
            ) : null}
            {part}
          </span>
        ))}
      </span>
    </span>
  );
}
