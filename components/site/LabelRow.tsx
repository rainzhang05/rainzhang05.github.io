import type { ReactNode } from 'react';

/**
 * One row on the page's label column: a quiet label on the left — a date
 * range, or the name of a skill group — and what it labels beside it. Under
 * 640px the label sits above; from there up it holds the column, and the
 * content wraps under it only if it would otherwise be squeezed below its own
 * minimum.
 *
 * Experience and project rows, the education entry and the skill groups are
 * all this one row, which is what keeps their two left edges on the same two
 * lines all the way down the page.
 */
export function LabelRow({
  as: Tag = 'div',
  id,
  label,
  tabular = false,
  children,
}: {
  as?: 'div' | 'li';
  id?: string;
  label: string;
  /** For dates, so the figures of one row sit under the next row's. */
  tabular?: boolean;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className="flex flex-wrap items-start gap-x-8 gap-y-2">
      <span
        className={
          (tabular ? 'tabular ' : '') + 'w-full flex-none pt-0.5 text-body-14 text-ink-3 sm:w-label'
        }
      >
        {label}
      </span>
      <div className="min-w-0 flex-1 basis-content-min">{children}</div>
    </Tag>
  );
}
