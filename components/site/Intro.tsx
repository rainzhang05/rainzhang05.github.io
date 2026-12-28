import { Button, ButtonLink } from '@/components/ui/Button';
import { DotLine } from '@/components/ui/DotLine';
import { Headline } from '@/components/ui/Headline';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';
import type { Copy } from '@/lib/types';

/**
 * The first screen, on the page's two lines: who and where in the label
 * column, on the headline's own baseline, and the headline, a paragraph and
 * four ways on beside it. On a phone the label runs along the top instead.
 */
export function Intro({
  copy,
  resumeHref,
  copied = false,
  onCopyEmail,
}: {
  copy: Copy['intro'];
  /** The resume page for this language. The PDF is downloaded from there.
   * Prefetched from the first screen, so pressing it is a transition. */
  resumeHref: string;
  /** The address has just been copied: the button says so for as long as the toast does. */
  copied?: boolean;
  onCopyEmail: () => void;
}) {
  return (
    <section
      tabIndex={-1}
      id="intro"
      className="grid gap-x-lines gap-y-5 pb-10 pt-hero sm:pb-12 md:grid-cols-lines md:items-baseline"
    >
      <p className="label enter enter-1 m-0 text-body-14 leading-6 text-ink-3">
        <DotLine column>{copy.eyebrow}</DotLine>
      </p>

      <div className="min-w-0">
        <div className="enter enter-2">
          <Headline className="max-w-[13.21em] whitespace-pre-line break-keep text-balance">
            {copy.heading}
          </Headline>
        </div>
        <p className="enter enter-3 mt-6 max-w-[36.48em] text-body-lg text-ink-2">{copy.body}</p>
        {/* Two pairs, what is here and what is elsewhere, so that a row too
            narrow for all four breaks between them and never strands one. */}
        <div className="enter enter-4 mt-8 flex flex-wrap gap-3">
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={resumeHref} internal icon={<Icon name="file-text" size={16} />}>
              {copy.resume}
            </ButtonLink>
            <Button
              variant="secondary"
              className="needs-script"
              icon={<Icon name={copied ? 'check' : 'copy'} size={16} />}
              onClick={onCopyEmail}
            >
              {copy.copyEmail}
            </Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              variant="secondary"
              href={site.github}
              external
              icon={<Icon name="github" size={16} />}
            >
              {copy.github}
            </ButtonLink>
            <ButtonLink
              variant="secondary"
              href={site.linkedin}
              external
              icon={<Icon name="linkedin" size={16} />}
            >
              {copy.linkedin}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
