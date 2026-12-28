'use client';

import type { ReactNode } from 'react';
import { ContactForm } from '@/components/site/ContactForm';
import { LabelRow } from '@/components/site/LabelRow';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import { TextLink } from '@/components/ui/TextLink';
import { site } from '@/lib/site';
import type { Copy } from '@/lib/types';

/** An address as it is written out to be read: no scheme, and no "www". */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

/**
 * One way to get in touch: what it is, and the address. The address sits in a
 * flex line and not in a line of text, so its 24px is the label's 24px and the
 * two share a baseline whatever the text around them is set in.
 */
function Channel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <LabelRow pair label={label}>
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1">{children}</span>
    </LabelRow>
  );
}

const address = 'hit-y h-6 text-body-15';

export function ContactSection({
  copy,
  copied = false,
  onCopyEmail,
}: {
  copy: Copy;
  /** The address has just been copied: the button says so for as long as the toast does. */
  copied?: boolean;
  onCopyEmail: () => void;
}) {
  const { channels } = copy.contact;

  return (
    <section
      tabIndex={-1}
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-section-space"
    >
      <SectionHeading id="contact-heading">{copy.sections.contact}</SectionHeading>

      <LabelRow>
        <p className="m-0 max-w-measure text-body-lg">{copy.contact.lead}</p>
      </LabelRow>

      <dl className="m-0 mt-8 grid gap-5">
        <Channel label={channels.email}>
          <TextLink href={'mailto:' + site.email} className={address}>
            {site.email}
          </TextLink>
          <button
            type="button"
            onClick={onCopyEmail}
            className="no-copy hit-y needs-script inline-flex h-6 items-center gap-1.5 rounded-sm text-body-14 font-medium text-ink-2 transition-colors duration-fast ease-out hover:text-ink"
          >
            <Icon name={copied ? 'check' : 'copy'} size={14} />
            {copy.contact.copy}
          </button>
        </Channel>
        <Channel label={channels.linkedin}>
          <TextLink href={site.linkedin} external className={address}>
            {bare(site.linkedin)}
          </TextLink>
        </Channel>
        <Channel label={channels.github}>
          <TextLink href={site.github} external className={address}>
            {bare(site.github)}
          </TextLink>
        </Channel>
      </dl>

      <LabelRow label={channels.form} className="mt-10 print:hidden">
        <div className="max-w-measure">
          <ContactForm copy={copy.contact.form} />
        </div>
      </LabelRow>
    </section>
  );
}
