import type { ElementType, ReactNode } from 'react';

/**
 * The 12px tracked uppercase label that carries the whole layout: over the
 * first screen, at the head of every section, and above the footer's columns.
 * The only uppercase type in the system, apart from the section dock's labels,
 * which are drawn in the stylesheet.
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
