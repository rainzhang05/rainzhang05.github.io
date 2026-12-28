import { MARK_ON_DARK, WORD_MARK, techIcon, type TechName } from '@/lib/tech';

/**
 * Pill with the technology's own mark, in its original colours — except the
 * few that need help on the dark ground (MARK_ON_DARK in lib/tech.ts).
 * Marks are small (12-14px) and several are SVG, so they stay plain <img>
 * with explicit dimensions — sized, and no layout shift.
 *
 * They load eagerly rather than lazily. Each file is two or three kilobytes
 * and the whole set about 80KB, so there is nothing to defer; more to the point the
 * boot gate waits for them, and it can only wait for a request that exists.
 */
export function TechTag({ name, size = 'sm' }: { name: TechName; size?: 'sm' | 'md' }) {
  const src = techIcon(name);
  const px = size === 'sm' ? 12 : 14;
  const width = px * (WORD_MARK[name] ?? 1);

  return (
    <span
      className={
        'no-copy inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-rule text-ink-2 ' +
        (size === 'sm' ? 'h-6 px-[9px] text-pill' : 'h-7 px-[11px] text-caption')
      }
    >
      {src ? (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={width}
          height={px}
          loading="eager"
          decoding="async"
          draggable={false}
          data-on-dark={MARK_ON_DARK[name]}
          className="no-copy block object-contain"
          style={{ width, height: px }}
        />
      ) : null}
      {name}
    </span>
  );
}

export function TechTagList({ items, size }: { items: readonly TechName[]; size?: 'sm' | 'md' }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((name) => (
        <TechTag key={name} name={name} size={size} />
      ))}
    </div>
  );
}
