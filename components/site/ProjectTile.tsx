import Image from 'next/image';
import type { Project } from '@/lib/types';

/**
 * How wide a sheet is, against the tile it stands in: all of it but what
 * .work-tile leaves open on either side. A screenshot fills its sheet unless
 * its `scale` says more.
 */
const SHARE = 0.9;

/**
 * A phone draws three pixels to the unit, and a picture this size looks no
 * sharper at three than at two. Asking for seven tenths of its width there
 * takes a third off what the phone downloads.
 */
const PHONE_SHARE = 0.7;

/** The width a screenshot is drawn at, for next/image to pick a file by. */
function sizes(scale: number): string {
  const of = (tile: string, share = 1) =>
    `calc(${tile} * ${Number((SHARE * scale * share).toFixed(3))})`;

  return [
    `(max-width: 639px) ${of('(100vw - 48px)', PHONE_SHARE)}`,
    `(max-width: 767px) ${of('(100vw - 96px)')}`,
    `(max-width: 1079px) ${of('(50vw - 64px)')}`,
    `${Math.round(476 * SHARE * scale)}px`,
  ].join(', ');
}

/**
 * What a project looks like: a sheet standing on the page, turned a little away
 * from the reader, with the corner it comes out of left empty. There is nothing
 * around it. It has stood on a block of beige and in a hairline frame, and each
 * was the hardest thing on the page; what is left to say where a white
 * screenshot ends is the turn of it and the soft light under it.
 *
 * A project with nothing to photograph is drawn on a sheet of its own, in the
 * dock's vocabulary: rings on a hairline, and the sage disc for the part that
 * is the project itself. Every stroke of it is a border and not a fill, because
 * a fill is what paper and a forced palette leave out.
 *
 * Pressing the sheet opens the project's details. That is a shortcut for a
 * pointer to the toggle below it, which is the control a keyboard and a screen
 * reader are given. The empty corner is only page, and answers nothing.
 * .work-tile and .work-sheet in globals.css do the turning.
 */
export function ProjectTile({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { image, diagram } = project;
  const scale = image?.scale ?? 1;

  return (
    <div onClick={onOpen} className="work-tile no-copy peer/tile row-start-1">
      {image ? (
        <div className="work-sheet relative aspect-[1760/907] overflow-hidden rounded-lg">
          <div
            className="absolute left-0 top-0 aspect-[1760/907]"
            style={{ width: `${Number((scale * 100).toFixed(1))}%` }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes(scale)}
              loading="eager"
              draggable={false}
              className="shot no-copy object-cover object-left-top"
            />
          </div>
        </div>
      ) : null}

      {diagram ? (
        <div className="work-sheet work-drawing rounded-lg bg-sheet">
          <ol className="m-0 flex list-none flex-col gap-3 py-4 pl-5 pr-4 lg:gap-4 lg:py-5 lg:pl-[9%]">
            {diagram.map(({ part, note }, index) => {
              const last = index === diagram.length - 1;

              return (
                <li key={part} className="relative flex items-start gap-4">
                  {/* From the foot of this ring to the head of the next: 17px of
                      ring, 5px down, and the 12 or 16px between two steps. */}
                  {last ? null : (
                    <span
                      aria-hidden="true"
                      className="absolute left-2 top-[22px] h-[calc(100%-5px)] border-l border-ink-3 lg:h-[calc(100%-1px)]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={
                      'mt-[5px] h-[17px] w-[17px] flex-none rounded-pill ' +
                      (last ? 'border-8 border-sage bg-sage' : 'border border-ink-3')
                    }
                  />
                  <span className="min-w-0">
                    <span className="block text-body text-ink">{part}</span>
                    <span className="block text-body-14 text-ink-2">{note}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
