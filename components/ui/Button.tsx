import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'outline' | 'light' | 'ghost' | 'text';

export function Button({
  href,
  children,
  variant = 'primary',
  icon = true,
  className = '',
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: boolean | React.ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const external = /^(https?:|tel:|mailto:|#)/.test(href);
  const content = (
    <>
      <span>{children}</span>
      {typeof icon === 'boolean'
        ? icon && <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
        : icon}
    </>
  );
  const classes = `btn btn--${variant} ${className}`.trim();

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
