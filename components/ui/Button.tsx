import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

const SIZES = {
  sm: 'px-3.5 text-caption gap-1.5',
  md: 'px-[18px] text-body-14 gap-2',
} as const;

/** A label on one line keeps a fixed height; a wrapping one grows from it. */
const FIXED = {
  sm: 'h-8 whitespace-nowrap leading-none',
  md: 'h-10 whitespace-nowrap leading-none',
} as const;
const WRAPS = {
  sm: 'min-h-8 py-1.5 text-left leading-snug',
  md: 'min-h-10 py-2 text-left leading-snug',
} as const;

const VARIANTS = {
  /** On paper the fill is not printed, so there it is an outline like the rest. */
  primary:
    'bg-ink text-paper border-transparent hover:bg-ink-hover active:bg-ink print:border-rule print:text-ink',
  secondary: 'bg-transparent text-ink border-rule hover:border-ink-3 active:bg-surface',
} as const;

interface CommonProps {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon?: ReactNode;
  iconRight?: ReactNode;
  /** Let a long label run onto a second line instead of overrunning its column. */
  wrap?: boolean;
  children: ReactNode;
  className?: string;
}

const base =
  'no-copy hit-y inline-flex items-center justify-center rounded-button border font-medium no-underline transition-colors duration-fast ease-out disabled:pointer-events-none disabled:opacity-45 hover:no-underline';

function classes({
  variant = 'primary',
  size = 'md',
  wrap,
  className = '',
}: Pick<CommonProps, 'variant' | 'size' | 'wrap' | 'className'>) {
  return [base, wrap ? WRAPS[size] : FIXED[size], SIZES[size], VARIANTS[variant], className]
    .filter(Boolean)
    .join(' ');
}

export function Button({
  variant,
  size,
  icon,
  iconRight,
  wrap,
  children,
  className,
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes({ variant, size, wrap, className })} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}

/**
 * `internal` sends the link through next/link, which prefetches the route and
 * navigates without a document load — worth it for the hero's resume button,
 * the one link on the site most likely to be the next thing pressed. A
 * `download` cannot take that path: the router would try to render the PDF.
 */
export function ButtonLink({
  variant,
  size,
  icon,
  iconRight,
  wrap,
  children,
  className,
  href,
  external,
  download,
  internal,
}: CommonProps & {
  href: string;
  external?: boolean;
  download?: boolean;
  internal?: boolean;
}) {
  const shared = {
    className: classes({ variant, size, wrap, className }),
    children: (
      <>
        {icon}
        <span>{children}</span>
        {iconRight}
      </>
    ),
  };

  if (internal) return <Link href={href} {...shared} />;

  return (
    <a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      {...shared}
    />
  );
}
