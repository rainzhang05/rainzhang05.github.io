'use client';

import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/site/SectionHeading';
import { ContactForm } from '@/components/site/ContactForm';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { TextLink } from '@/components/ui/TextLink';
import { site } from '@/lib/site';
import type { Copy } from '@/lib/types';

/** An address as it is written out to be read: no scheme, and no "www". */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

/**
 * One labelled row of the contact list. The label column is its own and a
 * narrow one — three short words — not the page's date column, which would
 * take half of this half-width block.
 */
function Channel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-4 gap-y-0.5 sm:grid-cols-[76px_minmax(0,1fr)] sm:items-baseline">
      <dt className="text-body-14 text-ink-3">{label}</dt>
      <dd className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1">{children}</dd>
    </div>
  );
}

export function ContactSection({ copy, onCopyEmail }: { copy: Copy; onCopyEmail: () => void }) {
  const { channels } = copy.contact;

  return (
    <section
      tabIndex={-1}
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-section-space"
    >
      <SectionHeading id="contact-heading">{copy.sections.contact}</SectionHeading>

      <div className="grid items-start gap-x-gutter gap-y-10 md:grid-cols-2">
        <div className="min-w-0">
          <p className="m-0 max-w-measure text-body-lg">{copy.contact.lead}</p>
          <dl className="m-0 mt-6 grid gap-2.5 p-0 text-body-15">
            <Channel label={channels.email}>
              <TextLink href={'mailto:' + site.email}>{site.email}</TextLink>
              <Button
                variant="quiet"
                size="sm"
                className="needs-script"
                icon={<Icon name="copy" size={14} />}
                onClick={onCopyEmail}
              >
                {copy.contact.copy}
              </Button>
            </Channel>
            <Channel label={channels.linkedin}>
              <TextLink href={site.linkedin} external>
                {bare(site.linkedin)}
              </TextLink>
            </Channel>
            <Channel label={channels.github}>
              <TextLink href={site.github} external>
                {bare(site.github)}
              </TextLink>
            </Channel>
          </dl>
        </div>

        <div className="min-w-0">
          <ContactForm copy={copy.contact.form} />
        </div>
      </div>
    </section>
  );
}
