import { FullPageMessage } from '@/components/site/FullPageMessage';
import { TextLink } from '@/components/ui/TextLink';
import { site } from '@/lib/site';

/**
 * The body of the global 404 page. A missing URL carries no locale to read, so
 * this page — with its title in app/global-not-found.tsx — is the one place in
 * the site with English copy of its own rather than a key in the content
 * files. The last-resort error page has no locale either, and takes the
 * English strings of lib/content/error.ts.
 *
 * The way home is a plain anchor: this page is a document of its own, outside
 * the locale layout, so leaving it is a document load either way.
 */
export function NotFound() {
  return (
    <FullPageMessage
      label="404"
      heading="This page does not exist."
      body="The link may be out of date, or the address may have a typo in it."
    >
      <TextLink href="/">Back to {site.name}</TextLink>
    </FullPageMessage>
  );
}
