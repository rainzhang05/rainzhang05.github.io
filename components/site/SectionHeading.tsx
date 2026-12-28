import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';

/**
 * The heading that opens every section. On the home page it is a line of
 * plain title type standing on space alone; `rule` sets it the way the printed
 * resume does, as a small tracked label on a hairline.
 *
 * The home page used the tracked label too, until it was read in Japanese:
 * with no capitals to set, what was left was two or three grey characters the
 * size of a caption, holding up a whole section.
 */
export function SectionHeading({
  id,
  rule = false,
  children,
}: {
  id?: string;
  rule?: boolean;
  children: ReactNode;
}) {
  if (rule) {
    return (
      <div className="border-b border-rule pb-3">
        <Eyebrow as="h2" id={id}>
          {children}
        </Eyebrow>
      </div>
    );
  }

  return (
    <h2 id={id} className="pb-heading-space text-title font-normal text-ink">
      {children}
    </h2>
  );
}
