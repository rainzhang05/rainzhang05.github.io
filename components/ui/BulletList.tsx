import { Prose } from '@/components/ui/Prose';

/**
 * A plain bulleted list in the body's quiet ink. The bullets of an experience
 * panel and of a resume entry are this one list, so the two documents read in
 * one voice; `className` carries what differs between them, a measure or the
 * space above.
 */
export function BulletList({
  items,
  className = '',
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul
      className={
        'm-0 grid list-disc gap-1.5 pl-bullet text-body-15 text-ink-2' +
        (className ? ' ' + className : '')
      }
    >
      {items.map((item) => (
        <li key={item}>
          <Prose>{item}</Prose>
        </li>
      ))}
    </ul>
  );
}
