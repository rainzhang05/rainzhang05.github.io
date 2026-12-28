import Link from 'next/link';
import { LabelRow } from '@/components/site/LabelRow';
import { Icon } from '@/components/ui/Icon';
import { sectionLinks } from '@/lib/sectionLinks';
import { site } from '@/lib/site';
import type { Copy } from '@/lib/types';

/**
 * The page's last three rows, on the same two lines as the rest of it: whose
 * site this is, where to go in it, and where else to find its owner. Every
 * address is in ink and starts on the content line; the one glyph is the arrow
 * after a link that leaves the site.
 *
 * `sectionBase` is what the in-page hashes hang off — empty on the home page,
 * and the home page's address on any other route, where "#work" would
 * otherwise point at a section this page does not have. It applies to "Back to
 * top" as well as the Navigate row.
 *
 * It also decides the element, for the reason SiteHeader gives: on the home
 * page these are plain anchors that work before hydration, and anywhere else
 * they cross a route, where a plain anchor is a whole document load.
 */
export function SiteFooter({ copy, sectionBase = '' }: { copy: Copy; sectionBase?: string }) {
  const year = new Date().getFullYear();
  const pages = copy.footer.links.filter((link) => !link.external);
  const profiles = copy.footer.links.filter((link) => link.external);
  const linkClass =
    'no-copy hit-y inline-flex h-6 items-center gap-1 rounded-sm text-body-14 text-ink-2 no-underline transition-colors duration-fast ease-out hover:text-ink hover:no-underline';
  const backToTopClass =
    'no-copy hit-y inline-flex h-6 items-center gap-1 rounded-sm text-caption text-ink-2 no-underline transition-colors duration-fast ease-out hover:text-ink hover:no-underline';
  const rowClass = 'flex flex-wrap gap-x-6 gap-y-5 md:gap-y-2';
  const backToTop = (
    <>
      {copy.footer.backToTop}
      <Icon name="arrow-up" size={14} />
    </>
  );

  return (
    <footer className="mt-24 border-t border-rule pt-10 sm:mt-32">
      <div className="grid gap-5">
        <div className="grid gap-x-lines gap-y-1 md:grid-cols-lines">
          <div className="text-body-14 font-medium leading-6 text-ink">{site.name}</div>
          <p className="m-0 text-body-14 leading-6 text-ink-2">{copy.footer.tagline}</p>
        </div>

        <LabelRow label={copy.footer.navigate}>
          <nav aria-label={copy.labels.navigation.footer} className={rowClass}>
            {sectionLinks(copy).map((link) =>
              sectionBase ? (
                <Link key={link.id} href={sectionBase + link.href} className={linkClass}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.id} href={sectionBase + link.href} className={linkClass}>
                  {link.label}
                </a>
              )
            )}
            {pages.map((link) => (
              <Link key={link.id} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
        </LabelRow>

        <LabelRow label={copy.footer.elsewhere}>
          <div className={rowClass}>
            <a href={'mailto:' + site.email} className={linkClass}>
              {site.email}
            </a>
            {profiles.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                {link.label}
                <Icon name="arrow-up-right" size={14} />
              </a>
            ))}
          </div>
        </LabelRow>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pb-10 pt-5 text-caption text-ink-3">
        {/* The year is read when the page is built and again when it wakes up
            in the browser. From the first of January until the next deploy
            those two disagree, and a text mismatch makes React throw away the
            server's HTML for the whole page. Suppressed here, it keeps the
            year the page was built with instead. */}
        <span suppressHydrationWarning>
          {copy.footer.credit} · © {year}
        </span>
        {sectionBase ? (
          <Link href={sectionBase + '#top'} className={backToTopClass}>
            {backToTop}
          </Link>
        ) : (
          <a href={sectionBase + '#top'} className={backToTopClass}>
            {backToTop}
          </a>
        )}
      </div>
    </footer>
  );
}
