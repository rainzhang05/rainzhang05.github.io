/**
 * The first stop in the tab order on both pages: straight to the content, past
 * the header. Out of sight until it takes focus, then a small sheet in the
 * top-left corner.
 */
export function SkipLink({ label, className = '' }: { label: string; className?: string }) {
  return (
    <a
      href="#main"
      className={
        'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-sheet focus:px-4 focus:py-2 focus:text-body-14 focus:text-ink focus:no-underline focus:shadow-toast' +
        (className ? ' ' + className : '')
      }
    >
      {label}
    </a>
  );
}
