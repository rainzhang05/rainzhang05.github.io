import type { ElementType, ReactNode } from 'react';

/**
 * The 12px tracked uppercase label the printed resume opens each section with,
 * and so the resume page does too (see SectionHeading). It is the only
 * uppercase type on the site. The home page has none: Japanese has no capitals
 * to set, and a page that is read in both languages needs a hierarchy that
 * works in both.
 */
export function Eyebrow({
  as: Tag = 'div',
  id,
  children,
}: {
  as?: ElementType;
  /** For a heading that names its section through aria-labelledby. */
  id?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className="text-label font-medium uppercase text-ink-3">
      {children}
    </Tag>
  );
}
