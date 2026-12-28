/** The full stop a headline ends on, in either language. */
const STOP = /[.。]$/;

/**
 * The one large line at the top of a page, ending on a sage full stop.
 *
 * That dot is the site's mark: the favicon is an R and the same dot, set as
 * the full stop this line ends on. It is the only accent on the first screen,
 * and it is the text's own punctuation in another colour, so nothing is added
 * to read and nothing is lost where colours are forced.
 */
export function Headline({ children, className = '' }: { children: string; className?: string }) {
  const stop = STOP.exec(children)?.[0];

  return (
    <h1 className={'text-hero font-normal text-ink' + (className ? ' ' + className : '')}>
      {stop ? children.slice(0, -stop.length) : children}
      {stop ? <span className="text-sage">{stop}</span> : null}
    </h1>
  );
}
