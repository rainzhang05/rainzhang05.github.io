'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  panelMotion,
  panelTimeAt,
  panelTokens,
  supportsLinearEasing,
  unseenCloseMs,
} from '@/lib/panelMotion';
import { useBeforePaint } from '@/lib/useBeforePaint';

/** A panel's measured motion; `easing` is null where the browser has no linear(). */
interface MeasuredMotion {
  durationMs: number;
  easing: string | null;
}

/** How long the words that are leaving a shared place are given before the next ones come. */
const SWAP_LEAD_MS = 120;

/** What a toggle opens. Rows and project cards share it, so both move the same way. */
export function DisclosurePanel({
  id,
  open,
  beside,
  besideOpen = false,
  className = '',
  children,
}: {
  id: string;
  open: boolean;
  /** The panel that opens in the same place: the other project's of a pair. */
  beside?: string;
  /** Whether that one is open, so this one, shutting, leaves quickly. */
  besideOpen?: boolean;
  className?: string;
  children: ReactNode;
}) {
  /**
   * The panel's own content height decides how long it takes to open and the
   * easing that gets it there, so a tall row and a short one move at the same
   * speed at every moment, not just on average (see lib/panelMotion.ts). A
   * ResizeObserver keeps the figure right through reflow and late-loading
   * images.
   *
   * `scrollHeight` and not `getBoundingClientRect()`: a shut row is a grid
   * track at 0fr with its overflow hidden, and both the rect and offsetHeight
   * of the content inside it read 0 there, while scrollHeight reports its real
   * height in either state. The rect happens to be measured before the row
   * collapses today, so this is not a bug being fixed — it is the difference
   * between a figure that is right and one that is right by timing. Measure
   * zero and there is no motion to compute, so the panel would fall back to
   * --duration-base and snap open far faster than its neighbours.
   */
  const contentRef = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState<MeasuredMotion | null>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const linear = supportsLinearEasing();

    const measure = () => {
      const tokens = panelTokens(el);
      if (tokens === null) return;
      const computed = panelMotion(el.scrollHeight, tokens.speed, tokens.settleMs);
      if (computed === null) return;
      // Without linear() the duration still follows the distance, under --ease-panel.
      const next: MeasuredMotion = {
        durationMs: computed.durationMs,
        easing: linear ? computed.easing : null,
      };
      setMotion((current) =>
        current?.durationMs === next.durationMs && current.easing === next.easing ? current : next
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /**
   * Two starts are not the beginning of the motion, and both are put right
   * here, before the first frame is painted, by winding the transition on.
   *
   * A close starts where its bottom edge first comes into view. A tall panel
   * shut from near the top of the screen has that edge far below the fold, and
   * nothing it moves is visible until it rises past it — so the transition is
   * wound forward past that part before the first frame is painted (see
   * unseenCloseMs). What is left is the end of the motion every row ends on.
   *
   * Only from fully open: an opening interrupted half-way reverses over a
   * shortened, rescaled transition, which cannot be read off panelTimeAt.
   *
   * An opening that takes the place of another panel starts from the height
   * that one has already made. Started from nothing, everything below the pair
   * would rise to meet it and be pushed down again, and before the two shared
   * a place the new words came in half a screen down and slid up through a
   * blank. Now what is below moves by the difference and no more, and the
   * words change where they stand: the old go quickly (`data-beside` in
   * globals.css) and the new wait SWAP_LEAD_MS for them.
   *
   * Both only on the shared curve; the fallback easing is a different one.
   */
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(open);

  useBeforePaint(() => {
    const changed = wasOpen.current !== open;
    wasOpen.current = open;
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!changed || !panel || !content || !motion?.easing) return;
    if (typeof panel.getAnimations !== 'function') return;

    const tokens = panelTokens(content);
    if (tokens === null) return;
    const height = content.scrollHeight;
    // Reading layout here starts the transitions, still at their first frame.
    const { top, height: shown } = panel.getBoundingClientRect();

    // On a phone the two of a pair follow their own cards and share nothing.
    const other = beside === undefined ? null : document.getElementById('panel-' + beside);
    const place = other?.getBoundingClientRect();
    const shared = place !== undefined && Math.abs(place.top - top) <= 1;

    if (open) {
      if (!shared || place.height === 0) return;
      const startMs = panelTimeAt(height, place.height, tokens.speed, tokens.settleMs);
      for (const transition of panel.getAnimations()) {
        const { transitionProperty } = transition as CSSTransition;
        if (transitionProperty === 'grid-template-rows') transition.currentTime = startMs;
        if (transitionProperty === 'opacity') transition.currentTime = -SWAP_LEAD_MS;
      }
      return;
    }

    // Its place is taken: the other panel holds the height from here, and this
    // one has only to fade.
    if (shared && besideOpen) return;
    if (Math.abs(shown - height) > 1) return;

    const viewport = document.documentElement.clientHeight;
    const skipMs = unseenCloseMs(height, top, viewport, tokens.speed, tokens.settleMs);
    if (skipMs <= 0) return;
    for (const transition of panel.getAnimations()) {
      // The fade keeps its own time; the height and the visibility delay move on together.
      if ((transition as CSSTransition).transitionProperty === 'opacity') continue;
      transition.currentTime = skipMs;
    }
  }, [open, motion, beside, besideOpen]);

  return (
    <div
      ref={panelRef}
      id={'panel-' + id}
      role="region"
      aria-labelledby={'title-' + id}
      data-open={open}
      data-beside={besideOpen ? 'open' : undefined}
      className={'disclosure-panel' + (className ? ' ' + className : '')}
      style={
        motion === null
          ? undefined
          : ({
              '--panel-duration': motion.durationMs + 'ms',
              '--panel-ease': motion.easing ?? undefined,
            } as CSSProperties)
      }
    >
      <div className="-mx-1 min-h-0 overflow-hidden px-1">
        {/* 6px at the foot is what .hit-y reaches below a small button. With
            less, the last row's press area is cut off by this panel's edge and
            counted in its scrollHeight, and the panel opens as if it were
            taller than it is. */}
        <div ref={contentRef} className="disclosure-content grid gap-7 pb-1.5 pt-7">
          {children}
        </div>
      </div>
    </div>
  );
}
