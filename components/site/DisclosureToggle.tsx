import { Icon } from '@/components/ui/Icon';

/** "Show details" and its chevron: the one control that opens a row or a project. */
export function DisclosureToggle({
  id,
  title,
  open,
  onToggle,
  labels,
}: {
  id: string;
  title: string;
  open: boolean;
  onToggle: (id: string) => void;
  labels: { expand: string; collapse: string };
}) {
  const word = (text: string, shown: boolean) => (
    <span
      aria-hidden={shown ? undefined : true}
      className={
        'col-start-1 row-start-1 transition-opacity duration-fast ease-out' +
        (shown ? '' : ' opacity-0')
      }
    >
      {text}
    </span>
  );

  return (
    <button
      id={'button-' + id}
      type="button"
      aria-expanded={open}
      aria-controls={'panel-' + id}
      onClick={() => onToggle(id)}
      className="no-copy hit-y needs-script inline-flex h-8 items-center gap-1 rounded-sm text-left text-body-14 font-medium text-ink-2 transition-colors duration-fast ease-out hover:text-ink aria-expanded:text-ink"
    >
      <span className="grid">
        {word(labels.expand, !open)}
        {word(labels.collapse, open)}
      </span>
      <span
        className={
          'inline-flex transition-transform duration-panel-fade ease-out' +
          (open ? ' rotate-180' : '')
        }
      >
        <Icon name="chevron-down" size={16} />
      </span>
      <span className="sr-only"> {title}</span>
    </button>
  );
}
