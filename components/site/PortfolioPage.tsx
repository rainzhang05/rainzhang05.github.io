'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SectionDock } from '@/components/site/SectionDock';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SkipLink } from '@/components/site/SkipLink';
import { Intro } from '@/components/site/Intro';
import { ExperienceSection } from '@/components/site/ExperienceSection';
import { WorkSection } from '@/components/site/WorkSection';
import { BackgroundSection } from '@/components/site/BackgroundSection';
import { ContactSection } from '@/components/site/ContactSection';
import { Toast } from '@/components/ui/Toast';
import { panelDistanceAt, panelTokens } from '@/lib/panelMotion';
import { sectionLinks } from '@/lib/sectionLinks';
import { prefersReducedMotion } from '@/lib/reducedMotion';
import { resumePage, site, type Locale } from '@/lib/site';
import type { Copy } from '@/lib/types';

/** Longer than any panel takes to close, so a hold can never outlive its reason. */
const HOLD_LIMIT_MS = 2000;

/** How long the copy confirmation stays up. */
const TOAST_MS = 2200;

/** The air left above a project the page has scrolled to. */
const REVEAL_OFFSET = 24;

/** How far down the screen a project's details may start when its picture opens them. */
const DETAILS_AT = 0.5;

/** Long enough for the opened row to be committed and laid out before the scroll is aimed. */
const REVEAL_DELAY_MS = 60;

/** The longest a jump waits for a scroll already under way to finish. */
const REVEAL_WAIT_MS = 1000;

/**
 * The whole page. Only three pieces of state: which experience row is open,
 * which project row is open, and the toast. One row per list at a time.
 */
export function PortfolioPage({ copy, locale }: { copy: Copy; locale: Locale }) {
  const [openExperience, setOpenExperience] = useState<string | null>(null);
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();
  const revealTimer = useRef<ReturnType<typeof setTimeout>>();
  const revealFrame = useRef(0);

  // A change of language replaces this tree; a timer left running would then
  // set state, or scroll, on a page that is no longer there.
  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
      clearTimeout(revealTimer.current);
      cancelAnimationFrame(revealFrame.current);
    },
    []
  );

  /**
   * Scroll anchoring, switched off for as long as a panel takes to close.
   *
   * follow and revealProject both correct the scroll for a panel closing
   * above a row. A browser that anchors — Chrome, Firefox and WebKit — may
   * also move the page to keep what is on screen still while that panel
   * shrinks, and the two corrections add: the row is off by however much the
   * browser gave back. With anchoring off there is one correction, and it is
   * exact. It goes on body as well as html: Chrome keeps anchoring with html
   * alone, and picks a worse anchor.
   *
   * The values it puts back are the ones from before the first hold, so a
   * second hold made inside the first one's two seconds does not restore "none".
   */
  const anchorHold = useRef<{ timer: ReturnType<typeof setTimeout>; previous: string[] } | null>(
    null
  );

  const releaseAnchoring = useCallback(() => {
    const held = anchorHold.current;
    if (!held) return;
    clearTimeout(held.timer);
    [document.documentElement, document.body].forEach(
      (el, i) => (el.style.overflowAnchor = held.previous[i])
    );
    anchorHold.current = null;
  }, []);

  const suspendAnchoring = useCallback(() => {
    const both = [document.documentElement, document.body];
    const previous = anchorHold.current?.previous ?? both.map((el) => el.style.overflowAnchor);
    if (anchorHold.current) clearTimeout(anchorHold.current.timer);
    both.forEach((el) => (el.style.overflowAnchor = 'none'));
    anchorHold.current = { previous, timer: setTimeout(releaseAnchoring, HOLD_LIMIT_MS) };
  }, [releaseAnchoring]);

  useEffect(() => releaseAnchoring, [releaseAnchoring]);

  /**
   * Opening a row closes the one already open in its list, and when that one
   * sits above, its panel collapsing drags the row just clicked up the page —
   * over 900px for a project's panel on a phone, clean off the top of the
   * screen and out of reach. So while the panel above closes, the page gives
   * back exactly the height it loses, frame by frame, and the row stays under
   * the pointer that opened it. The browser's own scroll anchoring cannot do
   * this: it anchors to the closing panel's content, which never moves. Nor can
   * it be left on: while that panel is above the screen it gives the height
   * back as well, and the row would slide down by both, so this suspends it.
   *
   * The compensation is the panel's change in height, never the row's change
   * in position, so a reader who scrolls at the same time is not fought. And it
   * is kept as a running balance — what the page owes against how far it has
   * actually gone — because Safari and Firefox round each scroll to the pixel
   * grid, and forty frames of dropped fractions left the row 20px from where it
   * was clicked.
   *
   * `lead` is how far the row is meant to rise on the way, for a press that
   * asks to be shown something. It goes up along the panels' own motion, in the
   * same balance, so there is only ever one thing scrolling the page. The next
   * press, whatever it is, has its own idea of where the page should be: an
   * earlier one still gliding stops where it has got to, and only goes on
   * giving back what its closing panel loses.
   */
  const latest = useRef(0);

  const follow = useCallback(
    (id: string, closingId: string | null, lead: number) => {
      const press = ++latest.current;
      const row = document.getElementById('row-' + id);
      if (!row) return;
      const other = closingId === null ? null : document.getElementById('panel-' + closingId);
      const above =
        other && other.getBoundingClientRect().top < row.getBoundingClientRect().top ? other : null;
      if (!above && lead <= 0) return;
      suspendAnchoring();

      const tokens = prefersReducedMotion() ? null : panelTokens(document.documentElement);
      const from = above?.getBoundingClientRect().height ?? 0;
      const start = performance.now();
      let gone = 0;
      let led = 0;
      const step = () => {
        // Reopened before it finished: there is nothing left to give back. Nor
        // is there on a page that has been replaced.
        if (above?.dataset.open === 'true' || !row.isConnected) return;
        const ms = performance.now() - start;
        const height = above?.getBoundingClientRect().height ?? 0;
        const leading = press === latest.current && led < lead;
        if (leading) led = tokens ? panelDistanceAt(lead, ms, tokens.speed, tokens.settleMs) : lead;
        const due = led - (from - height) - gone;
        if (due !== 0) {
          const before = window.scrollY;
          window.scrollBy({ top: due, behavior: 'instant' });
          gone += window.scrollY - before;
        }
        if ((height > 0 || leading) && ms < HOLD_LIMIT_MS) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    [suspendAnchoring]
  );

  const toggleExperience = useCallback(
    (id: string) => {
      if (openExperience !== id) follow(id, openExperience, 0);
      setOpenExperience(openExperience === id ? null : id);
    },
    [openExperience, follow]
  );

  const toggleProject = useCallback(
    (id: string) => {
      if (openProject !== id) follow(id, openProject, 0);
      setOpenProject(openProject === id ? null : id);
    },
    [openProject, follow]
  );

  /**
   * A project opened from its picture. The toggle sits right above what it
   * opens; the picture is a screenful away from it, so on a laptop as on a
   * phone the details unfolded below the fold and the press looked as though it
   * had done nothing. So the page rises until they start half-way down the
   * screen — less, if that would take the project's own title off the top of
   * it, and not at all if they already do.
   */
  const showProject = useCallback(
    (id: string) => {
      const title = document.getElementById('title-' + id);
      const panel = document.getElementById('panel-' + id);
      if (openProject === id || !title || !panel) return toggleProject(id);

      const details = panel.getBoundingClientRect().top;
      const lead = Math.min(
        details - document.documentElement.clientHeight * DETAILS_AT,
        title.getBoundingClientRect().top - REVEAL_OFFSET
      );
      follow(id, openProject, Math.max(0, lead));
      setOpenProject(id);
    },
    [openProject, toggleProject, follow]
  );

  /**
   * "Related work" in an experience entry opens the project and goes to it.
   *
   * Where the row will be, not where it is. If another project is open above
   * it, that panel is closing and will carry the row up the page by whatever
   * height it still has, so that height comes off the target. Without it the
   * scroll was right only when the closing panel was below the fold — its
   * close is wound straight to the end there (see unseenCloseMs) — and wrong
   * by whatever was still on screen when it was not: the page glided to where
   * the row had been and left its title above the top of the screen.
   *
   * It waits a beat first, as it always has, so the scroll is aimed once the
   * opened row has been committed and laid out — and then for the page to be
   * at rest, for the reason given where it does.
   *
   * Focus goes too, as it does from the dock. The button that was pressed is
   * in a panel the reader has just been taken away from, and focus left there
   * means the next Tab scrolls the page straight back to it. It is moved
   * before the scroll starts, never during it.
   */
  const revealProject = useCallback(
    (id: string) => {
      const closingId = openProject !== null && openProject !== id ? openProject : null;
      const isAbove = (panel: HTMLElement | null, row: HTMLElement | null) =>
        panel !== null &&
        row !== null &&
        panel.getBoundingClientRect().top < row.getBoundingClientRect().top;

      // Before the close begins, not once it is under way.
      if (
        closingId !== null &&
        isAbove(document.getElementById('panel-' + closingId), document.getElementById('row-' + id))
      ) {
        suspendAnchoring();
      }

      setOpenProject(id);
      clearTimeout(revealTimer.current);
      cancelAnimationFrame(revealFrame.current);

      const aim = () => {
        const row = document.getElementById('row-' + id);
        if (!row) return;
        const closing = closingId === null ? null : document.getElementById('panel-' + closingId);
        const lost =
          closing !== null && isAbove(closing, row) ? closing.getBoundingClientRect().height : 0;

        document.getElementById('button-' + id)?.focus({ preventScroll: true });
        window.scrollTo({
          top: Math.max(0, window.scrollY + row.getBoundingClientRect().top - lost - REVEAL_OFFSET),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      };

      // Not while the page is still gliding from an earlier scroll — the one
      // that brought the pressed button into view when it was tabbed to, say.
      // WebKit lets a smooth scroll already under way run to its end and drops
      // any asked for meanwhile, and nothing cancels it, so the project opened
      // somewhere off screen. Two frames at rest, or the limit, then go.
      const until = performance.now() + REVEAL_WAIT_MS;
      let last = window.scrollY;
      let still = 0;
      const whenStill = () => {
        const y = window.scrollY;
        still = y === last ? still + 1 : 0;
        last = y;
        if (still >= 2 || performance.now() >= until) aim();
        else revealFrame.current = requestAnimationFrame(whenStill);
      };

      revealTimer.current = setTimeout(() => {
        revealFrame.current = requestAnimationFrame(whenStill);
      }, REVEAL_DELAY_MS);
    },
    [openProject, suspendAnchoring]
  );

  const dockLinks = useMemo(() => sectionLinks(copy), [copy]);

  /**
   * Jump to a section from the dock. Same window.scrollTo idiom as
   * revealProject above, but with no offset: scroll-padding-top is 0, so a
   * jump is meant to land on the section's own top edge.
   *
   * The dock is made of buttons rather than anchors, and a button does not move
   * the sequential focus navigation starting point the way an anchor does — so
   * put it there by hand, or the next Tab resumes at the dock and a screen
   * reader never follows.
   */
  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    window.scrollTo({
      top: Math.max(0, window.scrollY + section.getBoundingClientRect().top),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
    section.focus({ preventScroll: true });
    window.history.replaceState(null, '', '#' + id);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      clearTimeout(toastTimer.current);
      setToast(copy.contact.copied);
      toastTimer.current = setTimeout(() => setToast(null), TOAST_MS);
    } catch {
      window.location.href = 'mailto:' + site.email;
    }
  }, [copy.contact.copied]);

  return (
    <>
      <div
        id="top"
        tabIndex={-1}
        className="mx-auto box-border w-full max-w-container px-gutter-mobile sm:px-gutter"
      >
        <SkipLink label={copy.labels.skipToContent} />
        <SiteHeader
          name={site.name}
          links={copy.nav}
          locale={locale}
          themeLabels={copy.labels.theme}
          navigationLabels={copy.labels.navigation}
        />
        <main id="main" tabIndex={-1}>
          <Intro
            copy={copy.intro}
            resumeHref={resumePage[locale]}
            copied={toast !== null}
            onCopyEmail={copyEmail}
          />
          <WorkSection
            copy={copy}
            openId={openProject}
            onToggle={toggleProject}
            onShow={showProject}
          />
          <ExperienceSection
            copy={copy}
            openId={openExperience}
            onToggle={toggleExperience}
            onOpenProject={revealProject}
          />
          <BackgroundSection copy={copy} />
          <ContactSection copy={copy} copied={toast !== null} onCopyEmail={copyEmail} />
        </main>
        <SiteFooter copy={copy} />
      </div>
      <SectionDock links={dockLinks} label={copy.labels.sectionNav} onNavigate={scrollToSection} />
      <Toast message={toast} />
    </>
  );
}
