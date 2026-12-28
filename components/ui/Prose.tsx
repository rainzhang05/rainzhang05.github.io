/** Names that are one word to whoever reads them, hyphen and all. */
const WHOLE = /(ML-DSA(?:-\d+)?|post-quantum)/;

/**
 * Running copy, with the names a line may not cut in half held together. A
 * browser may break after any hyphen, and "ML-" at the end of one line with
 * "DSA" at the start of the next is a word cut in two; so, on a page that is
 * largely about it, is "post-" and "quantum". The content files hold
 * plain strings and this changes no character of them.
 */
export function Prose({ children }: { children: string }) {
  const parts = children.split(WHOLE);
  if (parts.length === 1) return <>{children}</>;

  return (
    <>
      {parts.map((part, index) =>
        // split() with a capture group alternates: text, name, text, name, …
        index % 2 === 0 ? (
          part
        ) : (
          <span key={index} className="whitespace-nowrap">
            {part}
          </span>
        )
      )}
    </>
  );
}
