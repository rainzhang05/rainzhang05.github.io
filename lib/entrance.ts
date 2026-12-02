import { entranceSections } from '@/lib/boot';
import { localeHome } from '@/lib/site';

/**
 * What the reader arrived at. One thing arrives per navigation: the first
 * screen, or the section they came for.
 *
 * The resume page's header and footer link to sections of the home page, so
 * arriving part-way down it is ordinary rather than exotic. Playing the first
 * screen's cascade there was wrong twice over — the section that was asked for
 * waited out every beat of an intro nobody could see, and the sections with no
 * beat of their own simply appeared — so each has an arrival of its own, and
 * it is the only thing that moves.
 *
 * The sections are the ones the inline script in lib/boot.ts knows: one list,
 * read here, so the script that decides before the page is parsed and the
 * router that decides after it can never disagree about what a hash means.
 * components/site/EntranceRouter.tsx is what calls these on a navigation.
 */

/**
 * `#top` is the document rather than a section — it is where the wordmark and
 * "Back to top" go — so arriving there is arriving at the first screen, which
 * is also what an unrecognised hash and no hash at all mean.
 */
export function entranceFromHash(hash: string): string {
  const id = hash.replace(/^#/, '');
  return entranceSections.includes(id) ? id : 'intro';
}

/** The home page is the only one with sections to arrive at. */
export function entranceFor(pathname: string, hash: string): string {
  const home: readonly string[] = Object.values(localeHome);
  return home.includes(pathname) ? entranceFromHash(hash) : 'intro';
}
