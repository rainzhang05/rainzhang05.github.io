'use client';

import type { ReactNode } from 'react';
import { DisclosurePanel } from '@/components/site/DisclosurePanel';
import { DisclosureToggle } from '@/components/site/DisclosureToggle';
import { LabelRow } from '@/components/site/LabelRow';
import { DotLine } from '@/components/ui/DotLine';
import { Prose } from '@/components/ui/Prose';

interface DisclosureRowProps {
  id: string;
  /** Left label column: the dates. */
  meta: string;
  title: string;
  /** Organisation and place, under the title. */
  subtitle?: string;
  summary: string;
  open: boolean;
  onToggle: (id: string) => void;
  /** h3 in a section, h4 inside a sub-list. */
  headingLevel?: 'h3' | 'h4';
  /** Company mark, under the dates. */
  mark?: ReactNode;
  labels: { expand: string; collapse: string };
  /** Panel content. Always rendered, so opening is instant. */
  children: ReactNode;
}

/**
 * One role: a row on the page's two lines that opens in place.
 *
 * The dates stand in the label column with the company's mark under them, so
 * every title starts on the content line whatever the width of the logo beside
 * it. Then what the role was, and one line to open it from. The projects are
 * cards and not rows, but they open with the same toggle and the same panel
 * (see WorkSection), so the two lists behave alike.
 *
 * The row opens from one control and nothing else: the words "Show details"
 * and a chevron, right where the panel unfolds. It rests in quiet ink, and
 * hover changes its colour and nothing else. While its row is open the chevron
 * turns over, the words become "Hide details" and both darken. The title,
 * summary and the rest of the row are plain text, so they can be selected like
 * any other prose on the page.
 *
 * The control carries aria-expanded and aria-controls. Its name starts with
 * the words it shows and ends with the row's title, hidden visually, so a
 * screen reader hears "Show details Full-Stack Engineer Intern, button,
 * collapsed" and the rows still tell apart in a list of controls.
 *
 * The panel takes the row's whole width, and what is in it stands on the same
 * two lines: "Work" in the label column, under the dates, and its bullets under
 * the summary. It is in the DOM at all times and animates height and opacity,
 * the same in both directions — see .disclosure-panel in globals.css.
 */
export function DisclosureRow({
  id,
  meta,
  title,
  subtitle,
  summary,
  open,
  onToggle,
  headingLevel = 'h3',
  mark,
  labels,
  children,
}: DisclosureRowProps) {
  const Heading = headingLevel;
  const titleId = 'title-' + id;

  return (
    <li id={'row-' + id}>
      <LabelRow label={meta} mark={mark} tabular>
        <Heading id={titleId} className="m-0 text-heading font-medium text-ink">
          {title}
        </Heading>
        {subtitle ? (
          <p className="mt-0.5 text-body-15 text-ink-2">
            <DotLine>{subtitle}</DotLine>
          </p>
        ) : null}
        <p className="mt-2.5 max-w-measure text-body-15 text-ink-2">
          <Prose>{summary}</Prose>
        </p>
        <div className="mt-2.5 flex">
          <DisclosureToggle id={id} title={title} open={open} onToggle={onToggle} labels={labels} />
        </div>
      </LabelRow>

      <DisclosurePanel id={id} open={open}>
        {children}
      </DisclosurePanel>
    </li>
  );
}
