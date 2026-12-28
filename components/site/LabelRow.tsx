import type { ReactNode } from 'react';

/**
 * One row on the page's two lines: a quiet label in the label column, and what
 * it labels beside it on the content line. Under 768px the label sits above,
 * and the header and the first screen fold at the same width.
 *
 * Everything on the page is this one row — a date beside a role, "How it
 * works" beside its paragraph, a skill group beside its technologies, "Email"
 * beside the address, "Navigate" beside the footer's links. The header and the
 * first screen stand on the same two lines, so there are only ever two left
 * edges from the top of the page to the bottom.
 *
 * On a phone, where a label heads what it labels instead of standing beside it,
 * it is set as the subhead it has become; a date stays quiet at either width,
 * because the title under it is the heading.
 *
 * The label's line is 24px, which is a pill's height and within a pixel of a
 * line of body text, so it lines up with either by starting where they do.
 */
export function LabelRow({
  as: Tag = 'div',
  pair = false,
  id,
  label,
  mark,
  tabular = false,
  className = '',
  children,
}: {
  as?: 'div' | 'li';
  /** Inside a <dl>: the label is its <dt> and the content its <dd>. */
  pair?: boolean;
  id?: string;
  /** Omit it and the content still stands on the content line. */
  label?: string;
  /** A company or school mark: under the label, or at the end of its line on a phone. */
  mark?: ReactNode;
  /** For a date beside a title: its figures sit under the next row's, and it
   *  drops 2px to share the larger title's baseline. */
  tabular?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const Label = pair ? 'dt' : 'div';
  const Content = pair ? 'dd' : 'div';

  return (
    <Tag
      id={id}
      className={'grid gap-x-lines gap-y-2 md:grid-cols-lines' + (className ? ' ' + className : '')}
    >
      <Label
        className={
          'items-center justify-between gap-x-lines md:block ' + (label || mark ? 'flex' : 'hidden')
        }
      >
        <span
          className={
            'label block text-body-14 leading-6 ' +
            (tabular
              ? 'tabular text-ink-3 md:pt-0.5'
              : 'font-medium text-ink md:font-normal md:text-ink-3')
          }
        >
          {label}
        </span>
        {mark ? <span className="block flex-none md:mt-3">{mark}</span> : null}
      </Label>
      <Content className="min-w-0">{children}</Content>
    </Tag>
  );
}
